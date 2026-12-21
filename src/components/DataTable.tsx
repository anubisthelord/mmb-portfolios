export type DataRow = {
  label: string;
  cells: string[];
  /** Which value cells get the highlight colour. */
  emphasis?: boolean[];
};

type Props = {
  headers: string[];
  rows: DataRow[];
};

export default function DataTable({ headers, rows }: Props) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[420px] border-collapse">
        <thead>
          <tr>
            {headers.map((header, i) => (
              <th
                key={header}
                scope="col"
                className={`whitespace-nowrap border-b border-line px-[22px] py-[13px] text-xs font-medium text-muted ${
                  i === 0 ? "text-left" : "text-right"
                }`}
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="[&>tr:last-child>td]:border-b-0">
          {rows.map((row) => (
            <tr key={row.label}>
              <td className="whitespace-nowrap border-b border-line px-[22px] py-[13px] text-left text-sm font-semibold text-ink">
                {row.label}
              </td>
              {row.cells.map((cell, i) => (
                <td
                  key={`${row.label}-${i}`}
                  className={`whitespace-nowrap border-b border-line px-[22px] py-[13px] text-right text-sm ${
                    row.emphasis?.[i] ? "font-semibold text-blue" : "text-body"
                  }`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
