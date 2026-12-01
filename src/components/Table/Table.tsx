import cn, { Argument } from 'classnames';
import { Merge } from '../../types/polymophic';

export type TableBaseProps = {
  bordered?: boolean;
  caption: React.ReactNode;
  captionPosition?: 'top' | 'bottom' | 'hidden';
  className?: Argument;
  headers: React.ReactNode[];
  multiline?: boolean;
  noScroll?: boolean;
  rows: React.ReactNode[][];
  size?: 'sm' | 'md' | 'lg';
}

export type TableProps = Merge<React.HTMLAttributes<HTMLDivElement>, TableBaseProps>;

export const Table = ({
  bordered,
  caption,
  captionPosition,
  className,
  headers,
  multiline,
  noScroll,
  rows,
  size,
  ...props
}: TableProps) => (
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
                {headers.map((header, index) => <th key={index} scope="col">{header}</th>)}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, rowIndex) => (
                <tr key={rowIndex}>
                  {row.map((cell, cellIndex) => <td key={cellIndex}>{cell}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
);
