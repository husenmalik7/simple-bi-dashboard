import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

type TopTransaction = {
  transactionId: string;
  date: string;
  region: string;
  revenue: number;
};

type TableDefaultProps = {
  topTransactions: TopTransaction[];
};

export default function TableDefault({ topTransactions }: TableDefaultProps) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="w-25">Id</TableHead>
          <TableHead>Date</TableHead>
          <TableHead>Region</TableHead>
          <TableHead className="text-right">Revenue</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {topTransactions.map((topTransaction) => (
          <TableRow key={topTransaction.transactionId}>
            <TableCell className="font-medium">
              {topTransaction.transactionId}
            </TableCell>
            <TableCell>{topTransaction.date}</TableCell>
            <TableCell>{topTransaction.region}</TableCell>
            <TableCell className="text-right">
              {topTransaction.revenue}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
