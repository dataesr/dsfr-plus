import cn, { Argument } from 'classnames';
import { Key, useRef } from 'react';
import { useComboBox, useFilter, useListBox, useOption } from 'react-aria';
import { ComboBoxState, Item, Node, useComboBoxState } from 'react-stately';
import styles from './styles.module.scss';

export type AutocompleteOption = {
  label: string;
  value: string;
}

export type AutocompleteProps = {
  className?: Argument;
  items: AutocompleteOption[];
  label: string;
  noResultsLabel?: string;
  onSearch?: (text: string) => void;
  onSelect?: (item: AutocompleteOption | null) => void;
}

type ResultProps = {
  item: Node<AutocompleteOption>;
  state: ComboBoxState<AutocompleteOption>;
}

const Result = ({ item, state }: ResultProps) => {
  const ref = useRef<HTMLLIElement>(null);
  const { isFocused, isSelected, optionProps } = useOption({ key: item.key }, state, ref);

  return (
    <li {...optionProps} className={cn(styles.result, { [styles.focused]: isFocused, [styles.selected]: isSelected })} ref={ref}>
      {item.rendered}
    </li>
  );
};

export const Autocomplete = ({
  className,
  items,
  label,
  noResultsLabel = 'Aucun résultat',
  onSearch,
  onSelect,
}: AutocompleteProps) => {
  const { contains } = useFilter({ sensitivity: 'base' });
  const inputRef = useRef<HTMLInputElement>(null);
  const listBoxRef = useRef<HTMLUListElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);

  const comboBoxProps = {
    allowsEmptyCollection: true,
    children: (item: AutocompleteOption) => <Item key={item.value}>{item.label}</Item>,
    defaultFilter: contains,
    ...(onSearch ? { items } : { defaultItems: items }),
    label,
    menuTrigger: 'input' as const,
    onInputChange: onSearch,
    onSelectionChange: (key: Key | null) => onSelect?.(items.find(({ value }) => value === key) ?? null),
  };
  const state = useComboBoxState(comboBoxProps);
  const { inputProps, labelProps, listBoxProps } = useComboBox({ ...comboBoxProps, inputRef, listBoxRef, popoverRef }, state);
  const { listBoxProps: listProps } = useListBox(listBoxProps, state, listBoxRef);
  const isEmpty = state.isOpen && state.collection.size === 0;

  return (
    <div className={cn('fr-input-group', styles.autocomplete, className)}>
      <label className="fr-label" {...labelProps}>{label}</label>
      <div className="fr-input-wrap fr-icon-search-line">
        <input className="fr-input" {...inputProps} ref={inputRef} />
      </div>
      {state.isOpen && (
        <div className={styles.popover} ref={popoverRef}>
          <ul {...listProps} className={styles.list} ref={listBoxRef}>
            {[...state.collection].map((item) => <Result item={item} key={item.key} state={state} />)}
          </ul>
          {isEmpty && <p aria-hidden="true" className={styles.empty}>{noResultsLabel}</p>}
        </div>
      )}
      <p className="fr-sr-only" data-live-announcer="true" role="status">{isEmpty ? noResultsLabel : ''}</p>
    </div>
  );
};
