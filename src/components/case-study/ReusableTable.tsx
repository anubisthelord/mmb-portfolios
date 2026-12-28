import React from "react";

interface ReusableTableProps<T extends Record<string, unknown>> {
    data: T[];
    heading?: string;
    className?: string;
    minWidth?: string;
    headers?: Partial<Record<keyof T, string>>;
    description?: string;
    headingPosition?: "center" | "left" | "right";
}

function ReusableTable<T extends Record<string, unknown>>({
    data,
    heading,
    description,
    className = "",
    minWidth = "600px",
    headers = {},
    headingPosition = "center",
}: ReusableTableProps<T>) {
    const columns = data.length > 0
        ? Object.keys(data[0]) as (keyof T)[]
        : [];

    const headingWrapperStyles = {
        center: "mx-auto px-2 [clip-path:polygon(20px_0,calc(100%_-_20px)_0,100%_100%,0_100%)]",
        left: "mr-auto pr-2 [clip-path:polygon(0_0,calc(98%_-_20px)_0,100%_100%,0_100%)]",
        right: "ml-auto [clip-path:polygon(20px_0,100%_0,100%_98%,0_100%)]",
    };

    const headingTextStyles = {
        center: "px-8 px-2 [clip-path:polygon(20px_0,calc(100%_-_20px)_0,100%_100%,0_100%)]",
        left: "pl-2 pr-8   [clip-path:polygon(0_0,calc(100%_-_20px)_0,100%_100%,0_100%)]",
        right: "pr-2 pl-8 [clip-path:polygon(20px_0,100%_0,100%_100%,0_100%)]",
    };

    return (
        <div className="w-full">

            {/* Optional Heading */}
            {heading && (
                <div
                    className={`max-w-full rounded-t-xl bg-[radial-gradient(circle,#E8EAF0_1.2px,transparent_1.9px)] [background-size:5px_5px] p-2.5 pb-0 ${description ? "w-full" : "w-fit"
                        } ${headingWrapperStyles[headingPosition]}`}
                >
                    <h2
                        className={`whitespace-pre-line  py-2 text-center bg-white text-xl font-semibold leading-[1.2] tracking-tight text-[#272D57] ${headingTextStyles[headingPosition]}`}
                    >
                        {heading}
                    </h2>

                    {description && (
                        <p className="text-base leading-relaxed text-[#64748B]">
                            {description}
                        </p>
                    )}
                </div>
            )}

            {/* Table Wrapper */}
            <section
                className={`bg-[radial-gradient(circle,#E8EAF0_1.2px,transparent_1.9px)] [background-size:5px_5px] p-2 md:p-3 ${className}`}
            >
                <div className="overflow-hidden bg-white">
                    <div className="overflow-x-auto">
                        <table
                            className="w-full border-collapse text-left"
                            style={{ minWidth }}
                        >
                            <thead>
                                <tr className="border-b border-[#E8EAF0]">
                                    {columns.map((column, index) => (
                                        <th
                                            key={`${String(column)}-${index}`}
                                            className="bg-gradient-to-b from-[#E8EAF032] to-white px-5 py-3 font-semibold uppercase text-[#d53333]"
                                        >
                                            {headers[column] ?? String(column)}
                                        </th>
                                    ))}
                                </tr>
                            </thead>

                            <tbody>
                                {data.map((row, rowIndex) => (
                                    <tr
                                        key={rowIndex}
                                        className="border-b border-[#E8EAF0] last:border-b-0 transition-colors duration-200 hover:bg-[#F8F9FC]"
                                    >
                                        {columns.map((column, columnIndex) => (
                                            <td
                                                key={`${String(column)}-${columnIndex}`}
                                                className={`px-5 py-3 align-top leading-relaxed ${columnIndex === 0
                                                        ? "font-semibold text-[#272D57]"
                                                        : "text-[#475569]"
                                                    }`}
                                            >
                                                {String(row[column] ?? "")}
                                            </td>
                                        ))}
                                    </tr>
                                ))}

                                {data.length === 0 && (
                                    <tr>
                                        <td
                                            colSpan={Math.max(columns.length, 1)}
                                            className="px-5 py-10 text-center text-sm text-[#64748B]"
                                        >
                                            No data available.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default ReusableTable;