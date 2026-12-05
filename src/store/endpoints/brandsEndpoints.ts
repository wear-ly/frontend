import { api } from '@/store/api';
import { fetchAllPages } from '@/store/api/fetchAllPages';
import type { Brand, BrandCreateInput, BrandUpdateInput } from '@/store/types';

const brandsEndpoints = api.injectEndpoints({
  endpoints: (builder) => ({
    getBrands: builder.query<Brand[], void>({
      queryFn: (_arg, _api, _extra, baseQuery) => fetchAllPages<Brand>(baseQuery, '/api/brands/'),
    }),
    getBrandById: builder.query<Brand, number>({
      query: (id) => `/api/brands/${id}/`,
    }),
    createBrand: builder.mutation<Brand, BrandCreateInput>({
      query: (body) => ({ url: '/api/brands/', method: 'POST', body }),
    }),
    updateBrand: builder.mutation<Brand, { id: number; body: BrandUpdateInput }>({
      query: ({ id, body }) => ({
        url: `/api/brands/${id}/`,
        method: 'PUT',
        body,
      }),
    }),
    patchBrand: builder.mutation<Brand, { id: number; body: BrandUpdateInput }>({
      query: ({ id, body }) => ({
        url: `/api/brands/${id}/`,
        method: 'PATCH',
        body,
      }),
    }),
    deleteBrand: builder.mutation<void, number>({
      query: (id) => ({ url: `/api/brands/${id}/`, method: 'DELETE' }),
    }),
  }),
});

export const {
  useGetBrandsQuery,
  useGetBrandByIdQuery,
  useCreateBrandMutation,
  useUpdateBrandMutation,
  usePatchBrandMutation,
  useDeleteBrandMutation,
} = brandsEndpoints;
