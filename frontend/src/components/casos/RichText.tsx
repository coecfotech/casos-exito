import type { StrapiBlock, StrapiBlockChild } from '@/types/strapi';

function renderChild(child: StrapiBlockChild, key: number) {
  if (child.type === 'link' && child.url) {
    return (
      <a key={key} href={child.url} className="text-blue-primary underline" rel="noopener">
        {child.children?.map(renderChild)}
      </a>
    );
  }
  let node: React.ReactNode = child.text ?? '';
  if (child.bold) node = <strong key={key}>{node}</strong>;
  if (child.italic) node = <em key={key}>{node}</em>;
  if (child.underline) node = <u key={key}>{node}</u>;
  return <span key={key}>{node}</span>;
}

/** Renderiza bloques de Strapi (paragraph / list) con el estilo de cuerpo del diseño (20/32). */
export default function RichText({ blocks }: { blocks: StrapiBlock[] | null | undefined }) {
  if (!blocks?.length) return null;
  return (
    <div className="flex flex-col gap-8 text-base leading-8 text-gray-dark lg:text-xl">
      {blocks.map((block, i) => {
        if (block.type === 'list') {
          const Tag = block.format === 'ordered' ? 'ol' : 'ul';
          return (
            <Tag key={i} className={block.format === 'ordered' ? 'list-decimal ps-[30px]' : 'list-disc ps-[30px]'}>
              {block.children.map((li, j) => (
                <li key={j}>{li.children?.map(renderChild)}</li>
              ))}
            </Tag>
          );
        }
        if (block.type === 'heading') {
          return (
            <h3 key={i} className="text-2xl font-bold">
              {block.children.map(renderChild)}
            </h3>
          );
        }
        return <p key={i}>{block.children.map(renderChild)}</p>;
      })}
    </div>
  );
}
