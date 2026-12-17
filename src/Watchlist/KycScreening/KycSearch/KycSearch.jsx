import { Fragment, useState } from "react";
import { Button, Input, Popover, Switch } from "antd";
import { PlusIcon, SettingConfigIcon } from "../../../assets/SVGIcon/SVGLogo";
import { NAME_SECTIONS, NAME_SETTINGS } from "../kycScreeningData";
import "./KycSearch.scss";

function Field({ id, label }) {
    return (
        <div className="kyc-field">
            <label className="text-label" htmlFor={id}>{label}</label>
            <Input id={id} className="kyc-input" />
        </div>
    );
}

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
    // The UBO and Name cards are switched on and off independently.
    const [uboEnabled, setUboEnabled] = useState(true);
    const [nameEnabled, setNameEnabled] = useState(false);
    const [multipleName, setMultipleName] = useState(false);
    const [settings, setSettings] = useState({
        passport: true,
        countryRisk: true,
        adverseMedia: true,
    });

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
                            <Field id="kyc-company-name" label="Company Name" />
                            <Field id="kyc-registration-no" label="Registration No." />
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
                            <Field id="kyc-name" label="Name" />
                            <div className="kyc-switch-row">
                                <Switch
                                    id="kyc-multiple-name"
                                    className="kyc-switch"
                                    checked={multipleName}
                                    onChange={setMultipleName}
                                />
                                <label className="text-body" htmlFor="kyc-multiple-name">
                                    Multiple Name
                                </label>
                            </div>
                        </div>

                        <div className="kyc-sections">
                            {NAME_SECTIONS.map((section) => (
                                <Fragment key={section.key}>
                                    {!section.noDivider && <hr className="kyc-divider" />}
                                    <div className="kyc-section">
                                        <Button
                                            type="text"
                                            className="kyc-plus-button"
                                            aria-label={`Add ${section.title}`}
                                        >
                                            <PlusIcon />
                                        </Button>
                                        <h4 className="text-title">{section.title}</h4>
                                    </div>
                                </Fragment>
                            ))}
                        </div>
                    </div>
                )}
            </section>

            <div className="kyc-search-actions">
                <Button type="primary" className="kyc-primary-button">
                    Search
                </Button>
            </div>
        </div>
    );
}
