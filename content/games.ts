/**
 * What is on Eungi's laptop: the small games and experiments hosted around eungg.com.
 * Add one entry per project. `href` can be a path on this site (`/games/foo`) or a full URL
 * (`https://foo.eungg.com`); full URLs open in a new tab. `soon` entries are listed but not linked.
 */
export type Game={id:string;title:string;blurb:string;href?:string;status:'live'|'soon'};

export const games:Game[]=[
 {id:'next',title:'something, eventually',blurb:'being made. slowly. no promises.',status:'soon'},
];
