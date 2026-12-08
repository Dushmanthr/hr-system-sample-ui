import type { ReactNode } from 'react';

export type Column<T> = {
  /** Column heading; also used as the label when the table stacks into cards on phones. */
  header: string;
  render: (row: T) => ReactNode;
  /** Shown as the card title on phones. */
  primary?: boolean;
  /** Hidden on phones to keep cards short. */
  hideOnMobile?: boolean;
};

type Props<T> = {
  columns: Column<T>[];
  rows: T[];
  rowKey: (row: T) => string;
  caption?: string;
};

/**
 * Responsive table. Desktop: a normal table. Phones (<720px): each row becomes a card,
 * with the column header shown beside each value (see `.dt` rules in global.css).
 */
export function DataTable<T>({ columns, rows, rowKey, caption }: Props<T>) {
  return (
    <div className="table-wrap">
      <table className="dt">
        {caption && <caption className="sr-only">{caption}</caption>}
        <thead>
          <tr>
            {columns.map((c, i) => (
              <th key={i} scope="col">
                {c.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={rowKey(r)}>
              {columns.map((c, i) => (
                <td key={i} data-label={c.header} className={[c.primary && 'dt-primary', c.hideOnMobile && 'dt-hide-mobile'].filter(Boolean).join(' ') || undefined}>
                  {c.render(r)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
