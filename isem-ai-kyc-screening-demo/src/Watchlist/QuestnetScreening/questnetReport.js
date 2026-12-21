import { getCompanyRecord } from "./questnetScreeningData";

const cell = (value) => (/[",\n]/.test(value) ? `"${String(value).replace(/"/g, "\"\"")}"` : value);
const line = (values) => values.map(cell).join(",");

// CSV report of one order: the order, then each company's details.
export function screeningReport(row) {
    const lines = [
        line(["Order ID", "Requested Date", "Policy No.", "Requester Name", "Requester ID", "File Ref No."]),
        line([row.orderId, row.requestedDate, row.policyNo, row.requesterName, row.requesterId, row.fileRefNo]),
    ];
    row.entities.forEach((entity) => {
        lines.push("", line(["Company Details", entity.name]));
        getCompanyRecord(entity).details.forEach(([label, value]) => lines.push(line([label, value])));
    });
    return lines.join("\n");
}
