import { Pagination, Select } from "antd";
import { PAGE_SIZES } from "../utils/pageSizes";
import "../Watchlist/KycScreening/KycHistory/KycHistory.scss";

export default function TablePager({ page, pageSize, total, onPage, onPageSize }) {
    return (
        <div className="kyc-history-pagination">
            <Pagination
                current={page}
                pageSize={pageSize}
                total={total}
                showLessItems
                showSizeChanger={false}
                onChange={onPage}
            />
            <Select
                className="kyc-page-size"
                popupClassName="kyc-page-size-dropdown"
                value={pageSize}
                aria-label="Rows per page"
                options={PAGE_SIZES.map((size) => ({ value: size, label: `${size} / page` }))}
                onChange={(size) => {
                    onPageSize(size);
                    onPage(1);
                }}
            />
        </div>
    );
}
