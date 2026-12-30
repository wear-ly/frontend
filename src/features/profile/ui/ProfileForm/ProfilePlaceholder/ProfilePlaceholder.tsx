type ProfilePlaceholderProps = {
  title: string;
  description: string;
};

const ProfilePlaceholder = ({ title, description }: ProfilePlaceholderProps) => {
  return (
    <section className="max-w-[847px] rounded-lg bg-[#fafafa] p-[21px]">
      <h2 className="font-heading text-[20px] font-normal">{title}</h2>
      <p className="mt-[26px] mb-0 font-poppins text-gray-dark">{description}</p>
    </section>
  );
};

export default ProfilePlaceholder;
