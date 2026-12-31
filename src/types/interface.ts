export interface Currency {
  code: string
  name: string
  symbol: string
}

export interface Language {
  iso639_1?: string
  iso639_2: string
  name: string
  nativeName?: string
}

export interface Country {
  name: string
  alpha2Code: string
  alpha3Code: string
  nativeName: string
  topLevelDomain: string[]
  population: number
  region: string
  subregion: string
  capital?: string
  borders?: string[]
  flags: {
    svg: string
    png: string
  }
  currencies?: Currency[]
  languages: Language[]
}
