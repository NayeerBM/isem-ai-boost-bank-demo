import { FilterPill } from "../DashboardChartsFilterPopover/DashboardChartsFilterPopover";
import { CalendarDatesIcon, CircleProgressQuarterIcon } from "../../assets/icons/SVGLogo";
import { QUARTER_SELECT_OPTIONS, YEAR_SELECT_OPTIONS } from "../DashboardChartsFilterPopover/dashboardChartPeriods";
import "./OverviewHeader.scss";

export default function OverviewHeader({ filter, onFilterChange }) {
    return (
        <header className="overview-header">
            <h2 className="card-title">Overview</h2>
            <div className="overview-filters">
                <FilterPill
                    icon={<CircleProgressQuarterIcon />}
                    placeholder="Filter Quarter"
                    clearLabel="All Quarters"
                    value={filter.quarter}
                    options={QUARTER_SELECT_OPTIONS}
                    onChange={(quarter) => onFilterChange({ ...filter, quarter })}
                />
                <FilterPill
                    icon={<CalendarDatesIcon />}
                    placeholder="Filter Year"
                    value={filter.year}
                    options={YEAR_SELECT_OPTIONS}
                    onChange={(year) => onFilterChange({ ...filter, year: year ?? filter.year })}
                />
            </div>
        </header>
    );
}
