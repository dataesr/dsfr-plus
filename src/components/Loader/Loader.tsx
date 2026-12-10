import cn, { Argument } from 'classnames';
import { Merge } from '../../types/polymophic';
import styles from './styles.module.scss';

export type LoaderBaseProps = {
  className?: Argument;
  label?: string;
}

export type LoaderProps = Merge<React.HTMLAttributes<HTMLDivElement>, LoaderBaseProps>;

export const Loader = ({ className, label = 'Chargement en cours', ...props }: LoaderProps) => (
  <div className={cn(styles.loader, className)} role="status" {...props}>
    <span aria-hidden="true" className={styles.dots}>
      <span />
      <span />
      <span />
      <span />
    </span>
    <span className="fr-sr-only">{label}</span>
  </div>
);
