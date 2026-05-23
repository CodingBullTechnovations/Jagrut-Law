type AdminPagePlaceholderProps = {
  title: string;
};

export function AdminPagePlaceholder({ title }: AdminPagePlaceholderProps) {
  return <h1>{title}</h1>;
}
