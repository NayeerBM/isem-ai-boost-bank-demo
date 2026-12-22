import { Pagination } from "antd";
import { PAGE_SIZES } from "../utils/pageSizes";
import "../Watchlist/KycScreening/KycHistory/KycHistory.scss";

export default function TablePager({ page, pageSize, total, onPage, onPageSize }) {
    return (
        <Pagination
            className="kyc-history-pagination"
            current={page}
            pageSize={pageSize}
            total={total}
            showLessItems
            showSizeChanger
            pageSizeOptions={PAGE_SIZES}
            onChange={(next, size) => {
                onPageSize(size);
                onPage(size === pageSize ? next : 1);
            }}
        />
    );
}
