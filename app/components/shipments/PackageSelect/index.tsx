import { css } from '@emotion/css';
import { title } from 'radash';

import Select from 'components/Select';

const PREDEFINED_PACKAGES = [
  {
    name: 'Parcel',
    description: (
      <>
        <ul>
          <li>
            Domestic: Maximum size for USPS Ground Advantage is 130&quot; in combined length and girth (distance around
            the thickest part). Other mail classes maximum size is 130&quot; in combined length and girth.
          </li>
          <li>International: Maximum length + height + thickness combined = 36 inches</li>
        </ul>
        Maximum weight is 70 lbs.
      </>
    ),
  },
  {
    name: 'Flat',
    description: (
      <>
        <ul>
          <li>Min: 11 ½&quot; x 6 ⅛&quot; x ¼&quot; (must exceed one of these dimensions)</li>
          <li>Max: 15&quot; x 12&quot; x 3/4&quot;</li>
        </ul>
        Maximum weight is 13 oz.
      </>
    ),
  },
  {
    name: 'Letter',
    description: (
      <>
        <ul>
          <li>Min: Domestic: 5&quot; x 3 ½&quot; x 0.007&quot; International: 5 ½&quot; x 3 ½&quot; x 0.007&quot;</li>
          <li>Max: 11 ½&quot; x 6 ⅛&quot; x ¼&quot;</li>
        </ul>
        Maximum weight is 3.5 oz.
      </>
    ),
  },
  {
    name: 'Card',
    description: (
      <>
        <ul>
          <li>Min Domestic: 5&quot; x 3 ½&quot; x 0.007&quot;</li>
          <li>Min International: 5 ½&quot; x 3 ½&quot; x 0.007&quot;</li>
          <li>Max: 6&quot; x 4 ¼&quot; x 0.016&quot;</li>
        </ul>
        Must be a flat surface
      </>
    ),
  },
  {
    name: 'FlatRateEnvelope',
    image: 'https://www.usps.com/c360/images/EP14F-0713.png',
    description: (
      <>
        12 ½&quot; x 9 ½&quot;
        <ul>
          <li>Domestic maximum weight is 70 lbs.</li>
          <li>International maximum weight is 4 lbs.</li>
        </ul>
      </>
    ),
  },
  {
    name: 'FlatRateLegalEnvelope',
    image: 'https://www.usps.com/c360/images/EP14F-0713.png',
    description: (
      <>
        15&quot; x 9 ½&quot;
        <ul>
          <li>Domestic maximum weight is 70 lbs.</li>
          <li>International maximum weight is 4 lbs.</li>
        </ul>
      </>
    ),
  },
  {
    name: 'FlatRatePaddedEnvelope',
    image: 'https://www.usps.com/c360/images/EP14F-0713.png',
    description: (
      <>
        12 ½&quot; x 9 ½&quot;
        <ul>
          <li>Domestic maximum weight is 70 lbs.</li>
          <li>International maximum weight is 4 lbs.</li>
        </ul>
      </>
    ),
  },
  {
    name: 'SmallFlatRateBox',
    image: 'https://www.usps.com/c360/images/Small-FRB-0713.png',
    description: (
      <>
        8 ⅝&quot; x 5 ⅜&quot; x 1 ⅝&quot;
        <p>Maximum weight is 70 lbs.</p>
      </>
    ),
  },
  {
    name: 'MediumFlatRateBox',
    image: 'https://www.usps.com/c360/images/FRB1-0713.png',
    description: (
      <>
        11&quot; x 8 ½&quot; x 5 ½&quot;
        <p>Maximum weight is 70 lbs.</p>
      </>
    ),
  },
  {
    name: 'LargeFlatRateBox',
    image: 'https://www.usps.com/c360/images/FRB-Large-0713.png',
    description: (
      <>
        12&quot; x 12&quot; x 5 ½&quot;
        <p>Maximum weight is 70 lbs.</p>
      </>
    ),
  },
  {
    name: 'LargeFlatRateBoxAPOFPO',
    image: 'https://www.usps.com/c360/images/FRB-Large-0713.png',
    description: (
      <>
        12&quot; x 12&quot; x 5 ½&quot;
        <p>Maximum weight is 70 lbs.</p>
      </>
    ),
  },
  {
    name: 'RegionalRateBoxA',
    image: 'https://faq.usps.com/servlet/rtaImage?eid=ka6t0000000bmOc&feoid=00Nt0000001WgZD&refid=0EMt0000008ONmS',
    description: (
      <>
        <ul>
          <li>A1: 10 ⅛&quot; x 7 ⅛&quot; x 5&quot;</li>
          <li>A2: 13 1/16&quot; x 11 1/16&quot; x 2 ½&quot;</li>
        </ul>
        <p>Maximum weight is 20 lbs.</p>
      </>
    ),
  },
  {
    name: 'RegionalRateBoxB',
    image: 'https://faq.usps.com/servlet/rtaImage?eid=ka6t0000000bmOc&feoid=00Nt0000001WgZD&refid=0EMt0000008ONmr',
    description: (
      <>
        <ul>
          <li>B1: 12 ½&quot; x 10 ½&quot; x 5 ½&quot;</li>
          <li>B2: 15&quot; x 12&quot; x 3&quot;</li>
        </ul>
        <p>Maximum weight is 20 lbs.</p>
      </>
    ),
  },
  {
    name: 'FedExEnvelope',
    image:
      'https://www.fedex.com/content/dam/fedex/apac-asia-pacific/MVP-APAC/images/2020/Q1/KR_EN_2019_8_web_jpg_NA_sm_envelope_marketing_72602050.jpg',
    description: (
      <>
        Inside dimensions: 9.252&quot; x 13.189&quot; (23.5cm x 33.5cm)
        <ul>
          <li>Maximum weight allowed: 17.6 oz. (500 g).</li>
          <li>Weight when empty: 1.8 oz.</li>
          <li>For documents (up to approximately 60 pages, 8.25&quot; x 11.75&quot;, 21 x 29.7 cm).</li>
        </ul>
      </>
    ),
  },
  {
    name: 'FedExBox',
    image: 'https://www.fedex.com/content/dam/fedex/us-united-states/shipping/images/2020/Q3/24x24x24_778461799.png',
  },
  {
    name: 'FedExPak',
    image:
      'https://www.fedex.com/content/dam/fedex/apac-asia-pacific/MVP-APAC/images/2020/Q2/KR_EN_2019_9_web_jpg_NA_padded_package_marketing_1609114223.jpg',
    description: (
      <>
        Inside dimensions: 11.75&quot; x 14.75&quot; (29.85 cm x 37.5 cm)
        <ul>
          <li>Maximum weight allowed: 5.5 lbs. (2.5 kg).*</li>
          <li>Weight when empty: 1 oz.</li>
          <li>Tear- and water-resistant pak for documents that need additional padding.</li>
        </ul>
      </>
    ),
  },
  {
    name: 'FedExTube',
    image:
      'https://www.fedex.com/content/dam/fedex/apac-asia-pacific/MVP-APAC/images/2020/Q1/KR_EN_2019_8_web_jpg_NA_fedex_tube_marketing_461912630.jpg',
    description: (
      <>
        Inside dimensions: 38&quot; x 6&quot; x 6&quot; x 6&quot; (96.52 cm x 15.24 cm x 15.24 cm x 15.24 cm)
        <ul>
          <li>Maximum weight allowed: 20 lbs. (9.07 kg).</li>
          <li>Weight when empty: 16 oz</li>
          <li>Triangular box for plans, posters, fabric rolls, charts and blueprints.</li>
          <li>The minimum billable weight for this FedEx packaging will be 4kg per package.</li>
        </ul>
      </>
    ),
  },
  {
    name: 'FedEx10kgBox',
    image:
      'https://www.fedex.com/content/dam/fedex/apac-asia-pacific/MVP-APAC/images/2020/Q1/KR_EN_2019_8_web_jpg_NA_10kg_box_marketing_911411376.jpg',
    description: (
      <>
        Inside dimensions: 15.81&quot; x 12.94&quot; x 10.19&quot; (40.16 cm x 32.86 cm x 25.88 cm)
        <ul>
          <li>Maximum weight allowed: 22 lbs. (10 kg); to qualify for the flat rate, weight cannot exceed 10 kg.</li>
          <li>Weight when empty: 31 oz.</li>
          <li>Double-walled box for added strength.</li>
        </ul>
      </>
    ),
  },
  {
    name: 'FedEx25kgBox',
    image:
      'https://www.fedex.com/content/dam/fedex/apac-asia-pacific/MVP-APAC/images/2020/Q1/KR_EN_2019_8_web_jpg_NA_25kg_box_marketing_403896697.jpg',
    description: (
      <>
        Inside dimensions: 21.56&quot; x 16.56&quot; x 13.19&quot; (54.8 cm x 42.1 cm x 33.5 cm)
        <ul>
          <li>Maximum weight allowed: 55 lbs. (25 kg); to qualify for the flat rate, weight cannot exceed 25 kg.</li>
          <li>Weight when empty: 57 oz.</li>
          <li>Double-walled box for added strength.</li>
        </ul>
      </>
    ),
  },
  {
    name: 'FedExSmallBox',
    image:
      'https://www.fedex.com/content/dam/fedex/apac-asia-pacific/MVP-APAC/images/2020/Q1/KR_EN_2019_8_web_jpg_NA_sm_box_marketing_38518354.jpg',
    description: (
      <>
        Inside dimensions: 12.25&quot; x 10.9&quot; x 1.5&quot; (31.12 cm x 27.69 cm x 3.81 cm).
        <ul>
          <li>Self-assembly box designed to hold a single reel of magnetic tape and small documents.</li>
          <li>Maximum weight allowed: 20 lbs. (9.07 kg).</li>
          <li>Weight when empty: 4.5 oz.</li>
          <li>For catalogs, file folders, videotapes and CDs.</li>
          <li>The minimum billable weight for this FedEx packaging will be 1kg per package.</li>
        </ul>
      </>
    ),
  },
  {
    name: 'FedExMediumBox',
    image:
      'https://www.fedex.com/content/dam/fedex/apac-asia-pacific/MVP-APAC/images/2020/Q1/KR_EN_2019_8_web_jpg_NA_md_box_marketing_801049786.jpg',
    description: (
      <>
        Inside dimensions: 13.25&quot; x 11.5&quot; x 2.38&quot; (33.66 cm x 29.21 cm x 6.03 cm).
        <ul>
          <li>Maximum weight allowed: 20 lbs. (9.07 kg).</li>
          <li>Weight when empty: 6.5 oz.</li>
          <li>For binders, books and heavy documents.</li>
          <li>The minimum billable weight for this FedEx packaging will be 1kg per package.</li>
        </ul>
      </>
    ),
  },
  {
    name: 'FedExLargeBox',
    image:
      'https://www.fedex.com/content/dam/fedex/apac-asia-pacific/MVP-APAC/images/2020/Q1/KR_EN_2019_8_web_jpg_NA_lg_box_marketing_2062388082.jpg',
    description: (
      <>
        Inside dimensions: 17.88&quot; x 12.38&quot; x 3&quot; (45.40 cm x 31.43 cm x 7.62 cm).
        <ul>
          <l>Maximum weight allowed: 20 lbs. (9.07 kg).</l>
          <l>Weight when empty: 14.5 oz.</l>
          <l>For side-by-side paper stacks, small parts and reports.</l>
          <l>The minimum billable weight for this FedEx packaging will be 1kg per package.</l>
        </ul>
      </>
    ),
  },
  {
    name: 'FedExExtraLargeBox',
    image:
      'https://www.fedex.com.cn/content/dam/fedex/apac-asia-pacific/images/shipping/packaging/cn_en_2022_10_master_web_extra_large_brown_box_mkt.png',
  },
];

const Option = ({ getStyles, data, innerRef, ...props }) => {
  return (
    <div
      ref={innerRef}
      style={{
        display: 'flex',
        // alignItems: 'center',
        padding: '5px 10px',
        gap: '10px',
      }}
      className={css(getStyles('option', props))}
      {...props.innerProps}
    >
      {data.pack.image && (
        <img src={data.pack.image} alt={data.pack.label} width={150} style={{ objectFit: 'contain' }} />
      )}
      <div style={{ paddingTop: 10, display: 'flex', flexDirection: 'column' }}>
        <div style={{ fontSize: 15, fontWeight: 'bold' }}>{data.label}</div>
        <div>{data.info}</div>
      </div>
    </div>
  );
};

const PackageSelect = ({ onChange, value }) => {
  const customStyles = {
    control: (base) => ({
      ...base,
      height: 35,
      minHeight: 35,
    }),
  };

  const opts = PREDEFINED_PACKAGES.map((pack) => ({
    value: pack.name,
    label: title(pack.name),
    info: pack.description,
    pack: pack,
  }));

  if (!opts || opts.length === 0) {
    return <></>;
  }

  return (
    <Select
      options={opts}
      onChange={onChange}
      styles={customStyles}
      placeholder="Package"
      components={{ Option }}
      value={value}
      maxMenuHeight={600}
    />
  );
};

export default PackageSelect;
