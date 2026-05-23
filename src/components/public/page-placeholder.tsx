type PagePlaceholderProps = {
  title: string;
};

export function PublicPagePlaceholder({ title }: PagePlaceholderProps) {
  return <h1>{title}</h1>;
}
