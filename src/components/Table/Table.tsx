import cn, { Argument } from 'classnames';
import { useState } from 'react';
import { Merge } from '../../types/polymophic';

type Sort = {
  column: number;
  direction: 'ascending' | 'descending';
}

export type TableBaseProps = {
  bordered?: boolean;
  caption: React.ReactNode;
  captionPosition?: 'top' | 'bottom' | 'hidden';
  className?: Argument;
  headers: React.ReactNode[];
  multiline?: boolean;
  noScroll?: boolean;
  rowHeader?: boolean;
  rows: React.ReactNode[][];
  size?: 'sm' | 'md' | 'lg';
  sortable?: boolean | number[];
  sortLabel?: string;
}

export type TableProps = Merge<React.HTMLAttributes<HTMLDivElement>, TableBaseProps>;

const compare = (a: React.ReactNode, b: React.ReactNode) => {
  if (typeof a === 'number' && typeof b === 'number') return a - b;
  return String(a ?? '').localeCompare(String(b ?? ''), 'fr', { numeric: true });
};

export const Table = ({
  bordered,
  caption,
  captionPosition,
  className,
  headers,
  multiline,
  noScroll,
  rowHeader,
  rows,
  size,
  sortable,
  sortLabel = 'Trier',
  ...props
}: TableProps) => {
  const [sort, setSort] = useState<Sort>();

  const sortedRows = rows.map((row, index) => ({ index, row }));
  if (sort) {
    sortedRows.sort((a, b) => {
      const result = compare(a.row[sort.column], b.row[sort.column]);
      return sort.direction === 'ascending' ? result : -result;
    });
  }

  const toggleSort = (column: number) => setSort({
    column,
    direction: sort?.column === column && sort.direction === 'ascending' ? 'descending' : 'ascending',
  });

  return (
    <div
      className={cn('fr-table', {
        [`fr-table--${size}`]: size && size !== 'md',
        'fr-table--bordered': bordered,
        'fr-table--no-scroll': noScroll,
        'fr-table--multiline': multiline,
        'fr-table--caption-bottom': captionPosition === 'bottom',
        'fr-table--no-caption': captionPosition === 'hidden',
      }, className)}
      {...props}
    >
      <div className="fr-table__wrapper">
        <div className="fr-table__container">
          <div className="fr-table__content">
            <table>
              <caption>{caption}</caption>
              <thead>
                <tr>
                  {headers.map((header, index) => {
                    const direction = sort?.column === index ? sort.direction : undefined;
                    const isSortable = sortable === true || (Array.isArray(sortable) && sortable.includes(index));
                    return (
                      <th aria-sort={direction} key={index} scope="col">
                        {isSortable ? (
                          <div className="fr-cell--sort">
                            <span className="fr-cell__title">{header}</span>
                            <button
                              className={cn('fr-btn fr-btn--sm', {
                                'fr-btn--sort': !direction,
                                'fr-btn--sort-asc': direction === 'ascending',
                                'fr-btn--sort-desc': direction === 'descending',
                              })}
                              onClick={() => toggleSort(index)}
                              type="button"
                            >
                              {sortLabel}
                            </button>
                          </div>
                        ) : header}
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody>
                {sortedRows.map(({ index, row }) => (
                  <tr key={index}>
                    {row.map((cell, cellIndex) => (rowHeader && cellIndex === 0
                      ? <th key={cellIndex} scope="row">{cell}</th>
                      : <td key={cellIndex}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
