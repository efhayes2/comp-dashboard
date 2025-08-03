import {
    Card,
    CardHeader,
    CardTitle,
    CardContent,
} from "@/components/ui/card";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { useState } from "react";
import { data as rawData } from "./data";

const tableBorder = "border border-gray-400";

type SortKey = "protocol" | "asset" | "category";
type SortOrder = "asc" | "desc";

export default function Dashboard() {
    const [sortKey, setSortKey] = useState<SortKey | null>(null);
    const [sortOrder, setSortOrder] = useState<SortOrder>("asc");

    const sortedData = [...rawData].sort((a, b) => {
        if (!sortKey) return 0;
        const aValue = a[sortKey]?.toLowerCase?.() ?? "";
        const bValue = b[sortKey]?.toLowerCase?.() ?? "";
        if (aValue < bValue) return sortOrder === "asc" ? -1 : 1;
        if (aValue > bValue) return sortOrder === "asc" ? 1 : -1;
        return 0;
    });

    const handleSort = (key: SortKey) => {
        if (sortKey === key) {
            setSortOrder(sortOrder === "asc" ? "desc" : "asc");
        } else {
            setSortKey(key);
            setSortOrder("asc");
        }
    };

    return (
        <div className="min-h-screen bg-muted p-8">
            <div className="max-w-7xl mx-auto">
                <h1 className="text-3xl font-bold mb-6 text-center text-blue-700">
                    📊 Protocol Dashboard
                </h1>

                <Card className="rounded-2xl shadow border border-gray-300 bg-white">
                    <CardHeader className="pb-0">
                        <CardTitle className="text-xl text-blue-800">Market Overview</CardTitle>
                    </CardHeader>
                    <CardContent className="overflow-auto p-0">
                        <Table className="text-sm border-separate border-spacing-0">
                            <TableHeader className="sticky top-0 bg-white shadow">
                                <TableRow>
                                    <TableHead
                                        className={tableBorder + " cursor-pointer"}
                                        onClick={() => handleSort("protocol")}
                                    >
                                        Protocol {sortKey === "protocol" ? (sortOrder === "asc" ? "↑" : "↓") : ""}
                                    </TableHead>
                                    <TableHead
                                        className={tableBorder + " cursor-pointer"}
                                        onClick={() => handleSort("asset")}
                                    >
                                        Asset {sortKey === "asset" ? (sortOrder === "asc" ? "↑" : "↓") : ""}
                                    </TableHead>
                                    <TableHead
                                        className={tableBorder + " cursor-pointer"}
                                        onClick={() => handleSort("category")}
                                    >
                                        Category {sortKey === "category" ? (sortOrder === "asc" ? "↑" : "↓") : ""}
                                    </TableHead>
                                    <TableHead className={tableBorder}>Liquidity</TableHead>
                                    <TableHead className={tableBorder}>Collateral Weight</TableHead>
                                    <TableHead className={tableBorder}>Liability Weight</TableHead>
                                    <TableHead className={tableBorder}>LTV</TableHead>
                                    <TableHead className={tableBorder}>Deposit Cap</TableHead>
                                    <TableHead className={tableBorder}>Borrow Cap</TableHead>
                                    <TableHead className={tableBorder}>Target Utilization</TableHead>
                                    <TableHead className={tableBorder}>Max Borrow Rate</TableHead>
                                    <TableHead className={tableBorder}>L30D Supply APY</TableHead>
                                    <TableHead className={tableBorder}>L30D Borrow APY</TableHead>
                                    <TableHead className={tableBorder}>L30D Utilization</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {sortedData.map((row, idx) => (
                                    <TableRow
                                        key={idx}
                                        className={idx % 2 === 0 ? "bg-blue-50" : "bg-white"}
                                    >
                                        <TableCell className={tableBorder}>{row.protocol}</TableCell>
                                        <TableCell className={tableBorder}>{row.asset}</TableCell>
                                        <TableCell className={tableBorder}>{row.category}</TableCell>
                                        <TableCell className={tableBorder}>{row.liquidity?.toLocaleString()}</TableCell>
                                        <TableCell className={tableBorder}>{row.collateralWeight}</TableCell>
                                        <TableCell className={tableBorder}>{row.liabilityWeight}</TableCell>
                                        <TableCell className={tableBorder}>{row.ltv}</TableCell>
                                        <TableCell className={tableBorder}>{row.depositCap?.toLocaleString()}</TableCell>
                                        <TableCell className={tableBorder}>{row.borrowCap?.toLocaleString()}</TableCell>
                                        <TableCell className={tableBorder}>{row.targetUtil}</TableCell>
                                        <TableCell className={tableBorder}>{row.maxBorrowRate}</TableCell>
                                        <TableCell className={tableBorder}>{row.supplyApy}</TableCell>
                                        <TableCell className={tableBorder}>{row.borrowApy}</TableCell>
                                        <TableCell className={tableBorder}>{row.utilization}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
