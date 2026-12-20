type SectionTitleProps = {
  children: string;
  description?: string;
  id?: string;
};

const SectionTitle = ({ children, description, id }: SectionTitleProps) => {
  return (
    <div className="flex flex-col gap-3" id={id}>
      <h2 className="font-display text-[36px] leading-[1.1] tracking-[-0.01em] text-primary md:text-[44px] md:tracking-[-0.02em]">
        {children}
      </h2>
      {description && (
        <p className="max-w-[40rem] text-[16px] leading-[26px] text-secondary md:text-[17px] md:leading-[28px]">
          {description}
        </p>
      )}
    </div>
  );
};

export default SectionTitle;
