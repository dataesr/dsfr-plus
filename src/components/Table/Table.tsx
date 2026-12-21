import cn, { Argument } from 'classnames';
import { useState } from 'react';
import { Merge } from '../../types/polymophic';

type Sort = {
  column: number;
  direction: 'ascending' | 'descending';
}

export type TableBaseProps = {
  isBordered?: boolean;
  caption: React.ReactNode;
  captionPosition?: 'top' | 'bottom' | 'hidden';
  className?: Argument;
  headers: React.ReactNode[];
  isMultiline?: boolean;
  hasNoScroll?: boolean;
  hasRowHeader?: boolean;
  rows: React.ReactNode[][];
  size?: 'sm' | 'md' | 'lg';
  isSortable?: boolean | number[];
  sortLabel?: string;
}

export type TableProps = Merge<React.HTMLAttributes<HTMLDivElement>, TableBaseProps>;

const compare = (a: React.ReactNode, b: React.ReactNode) => {
  if (typeof a === 'number' && typeof b === 'number') return a - b;
  return String(a ?? '').localeCompare(String(b ?? ''), document.documentElement.lang || undefined, { numeric: true });
};

export const Table = ({
  isBordered,
  caption,
  captionPosition,
  className,
  headers,
  isMultiline,
  hasNoScroll,
  hasRowHeader,
  rows,
  size,
  isSortable,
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
        'fr-table--bordered': isBordered,
        'fr-table--no-scroll': hasNoScroll,
        'fr-table--multiline': isMultiline,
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
                    const varIsSortable = Array.isArray(isSortable) ? isSortable.includes(index) : !!isSortable;
                    return (
                      <th aria-sort={direction} key={index} scope="col">
                        {varIsSortable ? (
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
                    {row.map((cell, cellIndex) => (hasRowHeader && cellIndex === 0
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
