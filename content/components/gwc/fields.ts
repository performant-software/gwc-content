// Core Data identifiers shared by the GWC record detail page and the map search detail panel.

// User-defined fields on items
export const FIELDS = {
  BIBLIOGRAPHY: '8e73708d-f64a-44d7-b47e-6d67e2e71fa2',
  BIBLIOGRAPHY_LINK_2: '4071bc11-b5f7-4ce5-9a2d-e5afb96a44b5',
  CONTENT_DESCRIPTION: 'f6557b9d-549f-45ce-913b-00d4dec845c5',
  CONTENT_TYPE: '7613079d-63c5-46c5-b506-8d32b5a8542f',
  DATE_RANGE: '6c31aa9a-b428-41fc-9caf-27643eff5be2',
  JOINING_FASTENING_DESCRIPTION: 'a88f4f7d-268d-48e2-90bb-3cdaeeda3710',
  ORIGINAL_LANGUAGE_FORMAT_TERM: '3796b4fe-eefe-42ff-b188-64fe19443f9f',
  RELIGIONS: '1ffaaa3a-fb4c-4a61-8387-10cacf7acc23',
  SCHOLARLY_FORMAT_TERM: 'ca81e307-cf9a-47ad-999c-964333298a4a',
  SCRIPTS: '8306bb72-f0ac-4c7d-ba8f-b0cdc4aba791',
  SIGNIFICANCE: '5dc020f0-096f-4789-b53f-d865427ba1e9',
  STRUCTURAL_FORM: '45c14f22-a92c-4e91-9ec2-51bb40ba2eff',
  SUBCATEGORY: '95cd1b57-8743-4188-9f20-03dd87e1ec2f',
  TYPE: '6482cd6c-6f8c-46dd-b89a-ea548fade985',
  WITNESS_TEXT: '195ad1e5-c05a-42e0-94ac-295454005ee4',
  ZOTERO_BIBLIOGRAPHY: '32f4b5ac-e759-4b99-ad56-73bc02097609'
};

// Relationships from items. The writing equipment relationships are defined on the taxonomy
// side, so items sit on the inverse side of them.
export const RELATIONSHIPS = {
  BINDING_TYPES: '344b70aa-ee14-465b-a4b2-24d47bd317a8',
  CURRENT_LOCATIONS: '04ec202b-09af-4233-8c3e-3b7ec0a8aca5',
  FINDSPOT: '6e6d09c6-3711-49cd-ac36-20c9db7f882e',
  GEOPOLITICAL_CONTEXT: '786ddc04-3d48-45c9-8555-fe4bc4619509',
  LANGUAGES: '3f4133c2-8437-41ca-8252-b4d56d7dcbe4',
  OBJECT_CONSTITUENT_MATERIALS: '96c5f3e4-c5df-488a-8be5-0b0f05bf719b',
  PLACE_OF_COMPOSITION: '9790b6d5-64fd-47fa-bf7b-dd421610a4be',
  PRIMARY_SUPPORT_MATERIALS: '9661c1a6-14f8-4996-aa86-aeb8ede82c60',
  REPORTED_OR_DEPICTED_MATERIALS: 'bb364fb1-24c5-42ed-8f30-0db8f653d7d9',
  WRITING_EQUIPMENT_FUNCTIONS: 'e214ffae-0ea6-48e8-ad0a-cd50813df164',
  WRITING_EQUIPMENT_OBJECT_TYPES: '380d1e16-01c5-46f4-9460-14e67889ca47'
};

// User-defined fields on related records
export const GEOPOLITICAL_CONTEXT_REGION = '1366cde1-a556-4557-90a7-9f0db8efc39e';

export const MEDIA_FIELDS = {
  LICENSING_INFO: '0fd4f02d-cc00-44ec-bef5-faabb4df9532',
  PHOTO_CREDIT: '2f92b57d-d283-48de-bdf0-99724cd55bd8',
  SOURCE_URL: 'ff4a2ed2-da38-4fb2-bb77-16f1d485e708'
};

// "Reported or Depicted Materials" is labelled by the item's subcategory
export const MATERIALS_LABELS = {
  'Image Witness': { en: 'Depicted materials' },
  'Text Witness': { en: 'Reported materials' }
};

/**
 * Returns the passed value(s) as an alphabetical, deduplicated array.
 */
export const sortedUnique = (value) => [...new Set([].concat(value ?? []))].sort();
