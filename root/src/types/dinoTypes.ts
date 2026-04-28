export interface dinoTypes {
  sys:      DinoTypesSys;
  total:    number;
  skip:     number;
  limit:    number;
  items:    Item[];
  includes: Includes;
}

export interface Includes {
  Asset: Asset[];
}

export interface Asset {
  metadata: Metadata;
  sys:      AssetSys;
  fields:   AssetFields;
}

export interface AssetFields {
  title:       string;
  description: string;
  file:        File;
}

export interface File {
  url:         string;
  details:     Details;
  fileName:    string;
  contentType: ContentTypeEnum;
}

export type ContentTypeEnum = "image/jpeg" | "image/png" | string;

export interface Details {
  size:  number;
  image: Image;
}

export interface Image {
  width:  number;
  height: number;
}

export interface Metadata {
  tags:     any[];
  concepts: any[];
}

export interface AssetSys {
  space:            ContentType;
  id:               string;
  type:             FluffyType;
  createdAt:        Date;
  updatedAt:        Date;
  environment:      ContentType;
  publishedVersion: number;
  revision:         number;
  locale:           Locale;
  contentType?:     ContentType;
}

export interface ContentType {
  sys: ContentTypeSys;
}

export interface ContentTypeSys {
  id:       ID;
  type:     PurpleType;
  linkType: LinkType;
}

export type ID = string;

export type LinkType = string;

export type PurpleType = string;

export type Locale = string;

export type FluffyType = string;

export interface Item {
  metadata: Metadata;
  sys:      AssetSys;
  fields:   ItemFields;
}

export interface ItemFields {
  title:        string;
  images?:      Asset;
  description?: Description;
}

export interface Description {
  nodeType: string;
  data:     Data;
  content:  DescriptionContent[];
}

export interface DescriptionContent {
  nodeType: string;
  data:     Data;
  content:  ContentContent[];
}

export interface ContentContent {
  nodeType: string;
  value:    string;
  marks:    any[];
  data:     Data;
}

export interface Data {
}

export interface DinoTypesSys {
  type: string;
}
