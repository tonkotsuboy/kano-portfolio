/** 辞書の文字列にある `{name}` を values の値で置き換える（例: "{count} 件" → "12 件"） */
export const formatMessage = (template: string, values: Record<string, number | string>): string =>
  template.replace(/\{(\w+)\}/g, (placeholder, name: string) => {
    const value = values[name];
    return value === undefined ? placeholder : String(value);
  });
