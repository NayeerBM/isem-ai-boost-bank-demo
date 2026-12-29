import moment from "moment";

export const DATE_FORMAT = "DD-MM-YYYY";
export const DAY = 24 * 60 * 60 * 1000;

export function formatDate(time) {
    return moment.utc(time).format(DATE_FORMAT);
}
