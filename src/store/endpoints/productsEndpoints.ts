import type { FetchBaseQueryError } from '@reduxjs/toolkit/query';

import { api } from '@/store/api';
import { normalizeProduct } from '@/store/api/mappers/products.mapper';
import { fetchAllPages } from '@/store/api/fetchAllPages';
import { unwrapList } from '@/store/api/unwrapList';
import { catalogMetaEndpoints } from '@/store/endpoints/catalogMetaEndpoints';
import type {
  ApiProduct,
  ProductCardData,
  ProductImageRecord,
  ProductVariant,
  ProductWriteInput,
} from '@/store/types';

export type SimilarProductsPayload = {
  products: ApiProduct[];
  variants: ProductVariant[];
  images: ProductImageRecord[];
};

function isNumericProductId(value: string) {
  return /^\d+$/.test(value);
}

const productListEndpoints = api.injectEndpoints({
  endpoints: (builder) => ({
    /**
     * Raw list of products from the backend.
     * Useful when we need to resolve product by slug (the backend exposes /api/products/{id}/ only).
     */
    getProductsRaw: builder.query<ApiProduct[], void>({
      queryFn: (_arg, _api, _extra, baseQuery) =>
        fetchAllPages<ApiProduct>(baseQuery, '/api/products/'),
      providesTags: ['Product'],
    }),
  }),
  overrideExisting: process.env.NODE_ENV !== 'production',
});

const loadProductList = () =>
  productListEndpoints.endpoints.getProductsRaw.initiate(undefined, { subscribe: false });

export const productsEndpoints = api.injectEndpoints({
  endpoints: (builder) => ({
    getProducts: builder.query<ProductCardData[], void>({
      query: () => '/api/products/',
      transformResponse: (response: unknown) =>
        unwrapList(response).map((item, index) => normalizeProduct(item, index + 1)),
      providesTags: ['Product'],
    }),
    getProductById: builder.query<ProductCardData, number>({
      query: (id) => `/api/products/${id}/`,
      transformResponse: (response: unknown, _meta, id) => normalizeProduct(response, id),
      providesTags: (_result, _error, id) => [{ type: 'Product', id: `product-${id}` }],
    }),
    getProductRawById: builder.query<ApiProduct, number>({
      query: (id) => `/api/products/${id}/`,
      providesTags: (_result, _error, id) => [{ type: 'Product', id: `product-raw-${id}` }],
    }),
    createProduct: builder.mutation<ApiProduct, ProductWriteInput>({
      query: (body) => ({ url: '/api/products/', method: 'POST', body }),
      invalidatesTags: ['Product'],
    }),
    patchProduct: builder.mutation<ApiProduct, { id: number; body: ProductWriteInput }>({
      query: ({ id, body }) => ({
        url: `/api/products/${id}/`,
        method: 'PATCH',
        body,
      }),
      invalidatesTags: ['Product'],
    }),
    deleteProduct: builder.mutation<void, number>({
      query: (id) => ({ url: `/api/products/${id}/`, method: 'DELETE' }),
      invalidatesTags: ['Product'],
    }),
    getProductDetailsBySlugOrId: builder.query<ApiProduct | null, string>({
      async queryFn(slugOrId, { dispatch }, _extraOptions, baseQuery) {
        const numericId = Number(slugOrId);

        if (isNumericProductId(slugOrId)) {
          const productResult = await baseQuery(`/api/products/${numericId}/`);

          if (productResult.error) {
            return { error: productResult.error };
          }

          return { data: (productResult.data as ApiProduct) ?? null };
        }

        const list = await dispatch(loadProductList());

        if (!list.data) {
          return { error: list.error as FetchBaseQueryError };
        }

        const matchedProduct = list.data.find((item) => item.slug === slugOrId);

        if (!matchedProduct) {
          return { data: null };
        }

        const productResult = await baseQuery(`/api/products/${matchedProduct.id}/`);

        if (productResult.error) {
          return { error: productResult.error };
        }

        return { data: (productResult.data as ApiProduct) ?? matchedProduct };
      },
      providesTags: (_result, _error, slugOrId) => [
        { type: 'Product', id: `product-details-${slugOrId}` },
      ],
    }),
    /**
     * Products from the same subcategory, plus the variants and images needed to render them.
     */
    getSimilarProducts: builder.query<
      SimilarProductsPayload,
      { productId: number; subcategoryId: number }
    >({
      async queryFn({ productId, subcategoryId }, { dispatch }) {
        const { getProductVariants, getProductImages } = catalogMetaEndpoints.endpoints;
        const [list, variants, images] = await Promise.all([
          dispatch(loadProductList()),
          dispatch(getProductVariants.initiate(undefined, { subscribe: false })),
          dispatch(getProductImages.initiate(undefined, { subscribe: false })),
        ]);

        if (!list.data) {
          return { error: list.error as FetchBaseQueryError };
        }

        const products = list.data.filter(
          (item) =>
            Number(item.subcategory) === Number(subcategoryId) &&
            Number(item.id) !== Number(productId) &&
            item.is_active !== false &&
            !item.is_hidden,
        );
        const watchedIds = new Set([Number(productId), ...products.map((item) => Number(item.id))]);

        return {
          data: {
            products,
            variants: (variants.data ?? []).filter((item) => watchedIds.has(Number(item.product))),
            images: images.data ?? [],
          },
        };
      },
      providesTags: (_result, _error, arg) => [{ type: 'Product', id: `similar-${arg.productId}` }],
    }),
  }),
  overrideExisting: process.env.NODE_ENV !== 'production',
});

export const {
  useGetProductsQuery,
  useGetProductByIdQuery,
  useGetProductRawByIdQuery,
  useCreateProductMutation,
  usePatchProductMutation,
  useDeleteProductMutation,
  useGetProductDetailsBySlugOrIdQuery,
  useGetSimilarProductsQuery,
} = productsEndpoints;

export const { useGetProductsRawQuery } = productListEndpoints;
