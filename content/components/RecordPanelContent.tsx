import Default from '@components/custom/default/RecordPanelContent';
import UserDefinedFieldView from '@components/UserDefinedFieldView';
import TranslationContext from '@contexts/TranslationContext';
import { Fragment, useContext } from 'react';
import {
  FIELDS,
  GEOPOLITICAL_CONTEXT_REGION,
  MATERIALS_LABELS,
  MEDIA_FIELDS,
  RELATIONSHIPS,
  sortedUnique
} from './gwc/fields';

/**
 * Map search detail panel for items, following gwc_detail_panel_specs.csv. Other models use
 * the default panel.
 *
 * Not yet possible, because the Core Data API does not return relationship-level fields:
 * Current Locations: Shelfmark; Languages: Script-Language Pair and Multilingual Format;
 * Object Constituent Materials: Component Role.
 */
const hasValue = (value) => value !== null
  && value !== undefined
  && value !== ''
  && !(Array.isArray(value) && value.length === 0);

const Row = ({ children, label }) => (
  <li className='mb-2'>
    <div className='text-muted'>{ label }</div>
    <div className='font-medium overflow-hidden text-ellipsis break-words'>{ children }</div>
  </li>
);

const Section = ({ rows, title }) => {
  const visible = rows.filter(Boolean);

  if (visible.length === 0) {
    return null;
  }

  return (
    <section className='mt-4'>
      <h2 className='font-semibold uppercase text-xs tracking-wide border-b border-neutral-200 pb-1'>{ title }</h2>
      <ol className='text-sm mt-2 leading-6'>
        { visible.map((row) => (
          <Row
            key={row.label}
            label={row.label}
          >
            { row.value }
          </Row>
        ))}
      </ol>
    </section>
  );
};

const Media = ({ labels, media, title }) => {
  if (media.length === 0) {
    return null;
  }

  const getValue = (item, uuid) => item.user_defined?.[uuid]?.value;

  return (
    <section className='mt-4'>
      <h2 className='font-semibold uppercase text-xs tracking-wide border-b border-neutral-200 pb-1'>{ title }</h2>
      { media.map((item) => (
        <div
          className='flex gap-3 mt-3 text-sm leading-5'
          key={item.uuid}
        >
          { item.content_type?.startsWith('image/') && (
            <a
              className='shrink-0'
              href={item.content_url}
              rel='noopener noreferrer'
              target='_blank'
            >
              <img
                alt={item.name}
                className='w-24 h-24 object-cover bg-neutral-100'
                loading='lazy'
                src={item.content_thumbnail_url}
              />
            </a>
          )}
          <div className='min-w-0 break-words'>
            <div className='font-medium'>{ item.name }</div>
            { getValue(item, MEDIA_FIELDS.PHOTO_CREDIT) && (
              <div>
                <span className='text-muted'>{ labels.credit }: </span>
                { getValue(item, MEDIA_FIELDS.PHOTO_CREDIT) }
              </div>
            )}
            { getValue(item, MEDIA_FIELDS.LICENSING_INFO) && (
              <div>
                <span className='text-muted'>{ labels.licence }: </span>
                { getValue(item, MEDIA_FIELDS.LICENSING_INFO) }
              </div>
            )}
            { getValue(item, MEDIA_FIELDS.SOURCE_URL) && (
              <a
                className='underline'
                href={getValue(item, MEDIA_FIELDS.SOURCE_URL)}
                rel='noopener noreferrer'
                target='_blank'
              >
                { labels.source }
              </a>
            )}
          </div>
        </div>
      ))}
    </section>
  );
};

const ItemPanel = (props) => {
  const { item, onNavigate, related } = props;
  const { lang, t } = useContext(TranslationContext);

  const translate = (strings) => strings[lang] || strings.en;
  const getValue = (uuid) => item.user_defined?.[uuid]?.value;

  // Row for a user-defined field
  const field = (uuid) => {
    const userDefined = item.user_defined?.[uuid];

    return hasValue(userDefined?.value) && {
      label: t(uuid),
      value: (
        <UserDefinedFieldView
          type={userDefined.type}
          value={userDefined.value}
        />
      )
    };
  };

  // Row for a multi-select field, as an alphabetical, deduplicated list
  const listField = (uuid) => hasValue(getValue(uuid)) && {
    label: t(uuid),
    value: sortedUnique(getValue(uuid)).join(', ')
  };

  // Related records for a relationship, deduplicated
  const getRelated = (model, relationship) => {
    const records = (related[model] || []).filter((record) => record.project_model_relationship_uuid === relationship);
    return records.filter((record, index) => records.findIndex((r) => r.uuid === record.uuid) === index);
  };

  // Row for a relationship. With a route, the names open the related record in the panel.
  const relationship = (model, uuid, options = {}) => {
    let records = getRelated(model, uuid);

    if (options.sort) {
      records = [...records].sort((a, b) => a.name.localeCompare(b.name));
    }

    return records.length > 0 && {
      label: options.label || t(options.inverse ? `${uuid}_inverse` : uuid),
      value: records.map((record, index) => (
        <Fragment key={record.uuid}>
          { options.route ? (
            <button
              className='underline text-left cursor-pointer'
              onClick={() => onNavigate(record.name, record.uuid, `${options.route}/${record.uuid}`)}
              type='button'
            >
              { record.name }
            </button>
          ) : record.name }
          { index < records.length - 1 && ', ' }
        </Fragment>
      ))
    };
  };

  // Regions of the item's geopolitical contexts
  const regions = sortedUnique(
    getRelated('events', RELATIONSHIPS.GEOPOLITICAL_CONTEXT)
      .map((event) => event.user_defined?.[GEOPOLITICAL_CONTEXT_REGION]?.value)
      .filter(hasValue)
  );

  // Brief binding summary: binding types, then the joining/fastening description
  const binding = [
    getRelated('taxonomies', RELATIONSHIPS.BINDING_TYPES).map((taxonomy) => taxonomy.name).join(', '),
    [].concat(getValue(FIELDS.JOINING_FASTENING_DESCRIPTION) ?? []).join(', ')
  ].filter(Boolean);

  const materialsLabel = MATERIALS_LABELS[getValue(FIELDS.SUBCATEGORY)];

  return (
    <>
      <Media
        labels={{
          credit: translate({ en: 'Credit' }),
          licence: translate({ en: 'Licence' }),
          source: translate({ en: 'Source' })
        }}
        media={related.mediaContents || []}
        title={translate({ en: 'Media' })}
      />
      <Section
        rows={[
          relationship('organizations', RELATIONSHIPS.CURRENT_LOCATIONS, { route: '/organizations' })
        ]}
        title={translate({ en: 'Current institution' })}
      />
      <Section
        rows={[
          field(FIELDS.TYPE),
          field(FIELDS.SUBCATEGORY)
        ]}
        title={translate({ en: 'Record information' })}
      />
      <Section
        rows={[
          field(FIELDS.DATE_RANGE),
          regions.length > 0 && { label: translate({ en: 'Region' }), value: regions.join(', ') },
          relationship('events', RELATIONSHIPS.GEOPOLITICAL_CONTEXT, { route: '/events' })
        ]}
        title={translate({ en: 'Dates and places' })}
      />
      <Section
        rows={[
          relationship('taxonomies', RELATIONSHIPS.LANGUAGES, { sort: true }),
          listField(FIELDS.SCRIPTS)
        ]}
        title={translate({ en: 'Languages and scripts' })}
      />
      <Section
        rows={[
          relationship('taxonomies', RELATIONSHIPS.PRIMARY_SUPPORT_MATERIALS),
          relationship('taxonomies', RELATIONSHIPS.OBJECT_CONSTITUENT_MATERIALS),
          relationship('taxonomies', RELATIONSHIPS.REPORTED_OR_DEPICTED_MATERIALS, {
            label: materialsLabel && translate(materialsLabel)
          })
        ]}
        title={translate({ en: 'Materiality' })}
      />
      <Section
        rows={[
          field(FIELDS.STRUCTURAL_FORM),
          field(FIELDS.SCHOLARLY_FORMAT_TERM),
          field(FIELDS.ORIGINAL_LANGUAGE_FORMAT_TERM),
          binding.length > 0 && { label: translate({ en: 'Binding' }), value: binding.join('; ') }
        ]}
        title={translate({ en: 'Format' })}
      />
      <Section
        rows={[
          field(FIELDS.CONTENT_DESCRIPTION),
          field(FIELDS.CONTENT_TYPE),
          relationship('taxonomies', RELATIONSHIPS.WRITING_EQUIPMENT_FUNCTIONS, { inverse: true }),
          field(FIELDS.WITNESS_TEXT)
        ]}
        title={translate({ en: 'Content' })}
      />
      <Section
        rows={[
          field(FIELDS.RELIGIONS)
        ]}
        title={translate({ en: 'Religion' })}
      />
      <Section
        rows={[
          field(FIELDS.SIGNIFICANCE)
        ]}
        title={translate({ en: 'Significance' })}
      />
      <Section
        rows={[
          field(FIELDS.BIBLIOGRAPHY),
          field(FIELDS.ZOTERO_BIBLIOGRAPHY),
          field(FIELDS.BIBLIOGRAPHY_LINK_2)
        ]}
        title={translate({ en: 'Bibliography' })}
      />
    </>
  );
};

const RecordPanelContent = (props) => props.name === 'item'
  ? <ItemPanel {...props} />
  : <Default {...props} />;

// The item panel renders its own media and related records
RecordPanelContent.options = {
  item: {
    cover: false,
    relations: false
  }
};

export default RecordPanelContent;
