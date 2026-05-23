type PublishSortFieldsProps = {
  idPrefix: string;
  sortOrder?: number;
  published?: boolean;
};

export function PublishSortFields({ idPrefix, sortOrder, published }: PublishSortFieldsProps) {
  return (
    <div className="jlf-admin-form__row">
      <div>
        <label className="jlf-admin-form__label" htmlFor={`${idPrefix}_sort_order`}>Sort Order</label>
        <input
          className="jlf-admin-form__input"
          id={`${idPrefix}_sort_order`}
          name="sort_order"
          type="number"
          min={0}
          defaultValue={sortOrder ?? 0}
        />
      </div>
      <label className="jlf-admin-form__checkbox" style={{ alignSelf: "end" }}>
        <input type="checkbox" name="is_published" defaultChecked={published ?? false} />
        Published
      </label>
    </div>
  );
}
