import { Pagination } from "antd";
import { PAGE_SIZES } from "../../utils/pageSizes";

export default function TablePager({ page, pageSize, total, onPage, onPageSize }) {
    return (
        <Pagination
            className="app-pagination"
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
