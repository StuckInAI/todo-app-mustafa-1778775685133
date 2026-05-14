import { FilterType } from '@/types';
import styles from './TodoFilter.module.css';
import clsx from 'clsx';

type TodoFilterProps = {
  filter: FilterType;
  onFilterChange: (filter: FilterType) => void;
};

export default function TodoFilter({ filter, onFilterChange }: TodoFilterProps) {
  const filters: { value: FilterType; label: string }[] = [
    { value: 'all', label: 'All' },
    { value: 'active', label: 'Active' },
    { value: 'completed', label: 'Completed' },
  ];

  return (
    <div className={styles.filterBar}>
      {filters.map((f) => (
        <button
          key={f.value}
          className={clsx(styles.filterBtn, { [styles.active]: filter === f.value })}
          onClick={() => onFilterChange(f.value)}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}
