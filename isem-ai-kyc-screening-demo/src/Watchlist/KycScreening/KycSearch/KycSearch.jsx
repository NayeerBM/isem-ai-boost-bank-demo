import { Fragment, useState } from "react";
import { Button, DatePicker, Image, Input, Popover, Select, Switch, Upload } from "antd";
import {
    CancelIcon,
    DeleteIcon,
    InfoCircleIcon,
    PlusIcon,
    SettingConfigIcon,
    SubtractIcon,
    UploadPicIcon,
} from "../../../assets/SVGIcon/SVGLogo";
import {
    COUNT_OPTIONS,
    COUNTRY_OPTIONS,
    DIFFERENCE_OPTIONS,
    ENTITY_TYPE_OPTIONS,
    GENDER_OPTIONS,
    ID_TYPE_OPTIONS,
    NAME_SECTIONS,
    NAME_SETTINGS,
    PEP_OPTIONS,
    PURPOSE_OPTIONS,
    SAMPLE_ATTACHMENTS,
    SANCTION_COUNTRY_OPTIONS,
    SPECIAL_INTEREST_OPTIONS,
} from "../kycScreeningData";
import { KYC_SEARCH_RESULTS_PATH, UBO_MATCH_SELECTION_PATH } from "../../../routePaths";
import { useNavigate } from "react-router-dom";
import { ACTION_DELAY } from "../../../hooks/useLoading";
import { withQuery } from "../../../utils/withQuery";
import samplePassport from "../../../assets/images/sample-passport.png";
import "./KycSearch.scss";

// Label above a 46px control; children replace the default text input.
function Field({ id, label, children, ...inputProps }) {
    return (
        <div className="kyc-field">
            <label className="text-label" htmlFor={id}>{label}</label>
            {children || <Input id={id} className="kyc-input" {...inputProps} />}
        </div>
    );
}

function SelectField({ id, label, options, multiple, ...props }) {
    return (
        <Field id={id} label={label}>
            <Select
                id={id}
                className="kyc-select"
                popupClassName="kyc-select-dropdown"
                placeholder="Please select"
                mode={multiple ? "multiple" : undefined}
                maxTagCount="responsive"
                showArrow
                showSearch
                options={options.map((value) => ({ value, label: value }))}
                {...props}
            />
        </Field>
    );
}

function DateField({ id, label, ...props }) {
    return (
        <Field id={id} label={label}>
            <DatePicker
                id={id}
                className="kyc-picker"
                popupClassName="kyc-picker-dropdown"
                {...props}
            />
        </Field>
    );
}

function SwitchRow({ id, label, checked, onChange, className = "" }) {
    return (
        <div className={`kyc-switch-row ${className}`}>
            <Switch id={id} className="kyc-switch" checked={checked} onChange={onChange} />
            <label className="text-body" htmlFor={id}>{label}</label>
        </div>
    );
}

// Figma "Multiple Name": two numbered name rows, each removable, plus an add link.
// Devtest has no multiple name yet, so the behaviour follows Figma. The switch stays
// 16px below Name as in "Search > Name" (the older "Multiple Name" frame has 17px).
function MultipleNameFields() {
    const [rows, setRows] = useState([1, 2]);
    const [nextId, setNextId] = useState(3);
    const addRow = () => {
        setRows((list) => [...list, nextId]);
        setNextId((id) => id + 1);
    };
    return (
        <>
            {rows.map((rowId, index) => (
                <div key={rowId} className="kyc-name-row">
                    <Field id={`kyc-multiple-name-${rowId}`} label={`Multiple Name ${index + 1}`} />
                    <Button
                        type="text"
                        className="kyc-name-remove"
                        aria-label={`Remove Multiple Name ${index + 1}`}
                        onClick={() => setRows((list) => list.filter((id) => id !== rowId))}
                    >
                        <CancelIcon />
                    </Button>
                </div>
            ))}
            <Button type="link" className="kyc-name-add" onClick={addRow}>
                + Add Multiple Name
            </Button>
        </>
    );
}

// Field lists and options follow devtest; sizes follow the Figma Expanded frame.
// One ID set; suffix keeps the field ids unique when Multiple ID shows two sets.
function IdFields({ suffix = "" }) {
    const [sampleOpen, setSampleOpen] = useState(false);
    return (
        <>
            <SelectField id={`kyc-id-type${suffix}`} label="ID Type" options={ID_TYPE_OPTIONS} defaultValue="Identity Number" />
            <Field
                id={`kyc-id-reference${suffix}`}
                label={(
                    <span className="kyc-label-info">
                        ID Reference
                        {/* Like devtest, the icon opens a sample passport that shows where each number is. */}
                        <Button
                            type="text"
                            className="kyc-info-button"
                            aria-label="Show sample passport"
                            onClick={(event) => {
                                event.preventDefault();
                                setSampleOpen(true);
                            }}
                        >
                            <InfoCircleIcon />
                        </Button>
                    </span>
                )}
            />
            <Image
                className="kyc-sample-passport"
                src={samplePassport}
                alt="Sample passport"
                preview={{ visible: sampleOpen, src: samplePassport, onVisibleChange: setSampleOpen }}
            />
            <Field id={`kyc-security-no${suffix}`} label="Security No." />
            <DateField id={`kyc-expiry-date${suffix}`} label="Expiry Date" placeholder="Please select" format="DD/MM/YYYY" />
            <Field id={`kyc-expiry-security-no${suffix}`} label="Expiry Date Security No." />
        </>
    );
}

// Figma "Multiple ID": the switch turns the ID set into two "Identification" cards.
// Figma has no way to add a third card, so there are two.
const IDENTIFICATIONS = [1, 2];

function SearchIdFields() {
    const [multipleId, setMultipleId] = useState(false);
    return (
        <div className="kyc-fields">
            {multipleId
                ? IDENTIFICATIONS.map((number) => (
                        <section key={number} className="kyc-id-card" aria-labelledby={`kyc-identification-${number}`}>
                            <h5 id={`kyc-identification-${number}`} className="kyc-id-card-header text-title">
                                {`Identification ${number}`}
                            </h5>
                            <div className="kyc-fields kyc-id-card-body">
                                <IdFields suffix={`-${number}`} />
                            </div>
                        </section>
                    ))
                : <IdFields />}
            <SwitchRow id="kyc-multiple-id" label="Multiple ID" checked={multipleId} onChange={setMultipleId} />
        </div>
    );
}

function SearchFilterFields() {
    return (
        <div className="kyc-fields">
            <SelectField id="kyc-country" label="Country" options={COUNTRY_OPTIONS} multiple />
            <DateField
                id="kyc-year-of-birth"
                label="Year of Birth / Date of Incorporation"
                picker="year"
                placeholder="yyyy"
            />
            <div className="kyc-field-pair">
                <SelectField id="kyc-difference" label="Difference" options={DIFFERENCE_OPTIONS} showSearch={false} />
                <SelectField id="kyc-count" label="Count" options={COUNT_OPTIONS} showSearch={false} />
            </div>
            <SelectField id="kyc-entity-type" label="Entity Type" options={ENTITY_TYPE_OPTIONS} showSearch={false} />
            <SelectField id="kyc-gender" label="Gender" options={GENDER_OPTIONS} showSearch={false} />
        </div>
    );
}

function CategoryFilterFields() {
    // Figma draws the switch on; devtest starts it off, which is the behaviour we keep.
    const [suspended, setSuspended] = useState(false);
    return (
        <div className="kyc-fields">
            <SelectField id="kyc-pep" label="Politically Exposed Person" options={PEP_OPTIONS} multiple />
            <SelectField
                id="kyc-special-interest"
                label="Special Interest Category"
                options={SPECIAL_INTEREST_OPTIONS}
                multiple
            />
            <SelectField id="kyc-sanction-country" label="Sanction Country" options={SANCTION_COUNTRY_OPTIONS} multiple />
            <SwitchRow
                id="kyc-suspended-list"
                className="kyc-switch-row-loose"
                label="Display Suspended List"
                checked={suspended}
                onChange={setSuspended}
            />
        </div>
    );
}

function SearchImageUpload() {
    const [files, setFiles] = useState(SAMPLE_ATTACHMENTS);
    return (
        <div className="kyc-upload">
            <Upload.Dragger
                className="kyc-upload-drop"
                accept=".jpg,.jpeg,.png"
                multiple
                showUploadList={false}
                // Files stay in the browser until the search API exists.
                beforeUpload={(file) => {
                    setFiles((list) => [...list, file.name]);
                    return false;
                }}
            >
                <div className="kyc-upload-content">
                    <UploadPicIcon className="kyc-upload-pic" />
                    <div className="kyc-upload-text">
                        <strong>Upload File</strong>
                        <span>Drop or Select your files here</span>
                        <small>Formats allowed are .jpg, .jpeg, .png</small>
                    </div>
                </div>
            </Upload.Dragger>
            <ul className="kyc-upload-list">
                {files.map((name, index) => (
                    <li key={`${name}-${index}`}>
                        <span>{name}</span>
                        <Button
                            type="text"
                            className="kyc-upload-delete"
                            aria-label={`Remove ${name}`}
                            onClick={() => setFiles((list) => list.filter((_, i) => i !== index))}
                        >
                            <DeleteIcon />
                        </Button>
                    </li>
                ))}
            </ul>
        </div>
    );
}

function ScreeningPurposeFields() {
    const [purpose, setPurpose] = useState("Others");
    return (
        <div className="kyc-fields">
            <SelectField
                id="kyc-purpose"
                label="Purpose"
                options={PURPOSE_OPTIONS}
                value={purpose}
                onChange={setPurpose}
                showSearch={false}
            />
            {/* As in devtest, "Specify Others" only shows while Purpose is Others. */}
            {purpose === "Others" && <Field id="kyc-purpose-other" label="Specify Others" />}
        </div>
    );
}

const SECTION_BODIES = {
    searchId: SearchIdFields,
    searchFilter: SearchFilterFields,
    categoryFilter: CategoryFilterFields,
    searchImage: SearchImageUpload,
    screeningPurpose: ScreeningPurposeFields,
};

function CardHeader({ title, titleId, enabled, onToggle, children }) {
    return (
        <header className="kyc-card-header">
            <h2 id={titleId} className="text-title">{title}</h2>
            <div className="kyc-card-header-actions">
                {children}
                <Switch
                    className="kyc-switch"
                    checked={enabled}
                    onChange={onToggle}
                    aria-label={`${title} on or off`}
                />
            </div>
        </header>
    );
}

function NameSettings({ settings, onChange }) {
    return (
        <ul className="kyc-settings">
            {NAME_SETTINGS.map((item) => (
                <li key={item.key} className="kyc-switch-row">
                    <Switch
                        id={`setting-${item.key}`}
                        className="kyc-switch"
                        checked={settings[item.key]}
                        onChange={(checked) => onChange({ ...settings, [item.key]: checked })}
                    />
                    <label className="text-body" htmlFor={`setting-${item.key}`}>
                        {item.label}
                    </label>
                </li>
            ))}
        </ul>
    );
}

export default function KycSearch() {
    const navigate = useNavigate();
    // The UBO and Name cards are switched on and off independently.
    const [uboEnabled, setUboEnabled] = useState(true);
    const [nameEnabled, setNameEnabled] = useState(false);
    const [multipleName, setMultipleName] = useState(false);
    const [openSections, setOpenSections] = useState([]);
    const toggleSection = (key) => setOpenSections((keys) => (
        keys.includes(key) ? keys.filter((k) => k !== key) : [...keys, key]
    ));
    const [settings, setSettings] = useState({
        passport: true,
        countryRisk: true,
        adverseMedia: true,
    });
    const [search, setSearch] = useState({ company: "", registrationNo: "", name: "" });
    const setValue = (key) => (event) => setSearch((values) => ({ ...values, [key]: event.target.value }));

    // Like devtest, Search stays off until a switched-on card has a name to search.
    const uboReady = uboEnabled && search.company.trim() !== "";
    const nameReady = nameEnabled && search.name.trim() !== "";
    // Like devtest, Search spins while the search runs, then opens the results.
    const [searching, setSearching] = useState(false);
    const runSearch = () => {
        setSearching(true);
        setTimeout(openResults, ACTION_DELAY);
    };
    const openResults = () => {
        // UBO opens Match Selection; Name opens devtest's KYC search results
        // URL, an empty page until it is built.
        navigate(uboReady
            ? withQuery(UBO_MATCH_SELECTION_PATH, {
                    company: search.company.trim(),
                    registrationNo: search.registrationNo.trim(),
                })
            : withQuery(KYC_SEARCH_RESULTS_PATH, { name: search.name.trim() }));
    };

    return (
        <div className="kyc-search">
            <section className="card kyc-card" aria-labelledby="kyc-ubo-title">
                <CardHeader
                    title="UBO Screening"
                    titleId="kyc-ubo-title"
                    enabled={uboEnabled}
                    onToggle={setUboEnabled}
                />
                {uboEnabled && (
                    <div className="kyc-card-body kyc-ubo-body">
                        <h3 className="text-title">Search Name</h3>
                        <div className="kyc-fields">
                            <Field
                                id="kyc-company-name"
                                label="Company Name"
                                value={search.company}
                                onChange={setValue("company")}
                                onPressEnter={() => uboReady && runSearch()}
                            />
                            <Field
                                id="kyc-registration-no"
                                label="Registration No."
                                value={search.registrationNo}
                                onChange={setValue("registrationNo")}
                                onPressEnter={() => uboReady && runSearch()}
                            />
                        </div>
                    </div>
                )}
            </section>

            <section className="card kyc-card" aria-labelledby="kyc-name-title">
                <CardHeader
                    title="Name Screening"
                    titleId="kyc-name-title"
                    enabled={nameEnabled}
                    onToggle={setNameEnabled}
                >
                    <Popover
                        trigger="click"
                        placement="bottomRight"
                        align={{ offset: [11, 5] }}
                        overlayClassName="kyc-settings-popover"
                        content={<NameSettings settings={settings} onChange={setSettings} />}
                    >
                        <Button type="text" className="kyc-icon-button" aria-label="Name Screening settings">
                            <SettingConfigIcon />
                        </Button>
                    </Popover>
                </CardHeader>

                {nameEnabled && (
                    <div className="kyc-card-body kyc-name-body">
                        <h3 className="text-title kyc-name-title">Search Name</h3>
                        <div className="kyc-fields">
                            <Field
                                id="kyc-name"
                                label="Name"
                                value={search.name}
                                onChange={setValue("name")}
                                onPressEnter={() => (uboReady || nameReady) && runSearch()}
                            />
                            <SwitchRow
                                id="kyc-multiple-name"
                                label="Multiple Name"
                                checked={multipleName}
                                onChange={setMultipleName}
                            />
                            {multipleName && <MultipleNameFields />}
                        </div>

                        {/* Several sections can be open at once, like devtest. */}
                        <div className="kyc-sections">
                            {NAME_SECTIONS.map((section) => {
                                const open = openSections.includes(section.key);
                                const Body = SECTION_BODIES[section.key];
                                const showDivider = !section.noDivider
                                    || open
                                    || openSections.includes("categoryFilter");
                                return (
                                    <Fragment key={section.key}>
                                        {showDivider && <hr className="kyc-divider" />}
                                        <div className="kyc-section">
                                            <div className="kyc-section-header">
                                                <Button
                                                    type="text"
                                                    className="kyc-plus-button"
                                                    aria-expanded={open}
                                                    aria-label={`${open ? "Collapse" : "Expand"} ${section.title}`}
                                                    onClick={() => toggleSection(section.key)}
                                                >
                                                    {open ? <SubtractIcon /> : <PlusIcon />}
                                                </Button>
                                                <h4 className="text-title">{section.title}</h4>
                                            </div>
                                            {open && <Body />}
                                        </div>
                                    </Fragment>
                                );
                            })}
                        </div>
                    </div>
                )}
            </section>

            <div className="kyc-search-actions">
                <Button
                    type="primary"
                    className="kyc-primary-button"
                    disabled={!uboReady && !nameReady}
                    loading={searching}
                    onClick={runSearch}
                >
                    Search
                </Button>
            </div>
        </div>
    );
}
