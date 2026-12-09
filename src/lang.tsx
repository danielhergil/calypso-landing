import React, { createContext, useContext } from 'react';
import type { Lang, RouteKey } from './routes';

type Ctx = { lang: Lang; route: RouteKey };
const LangContext = createContext<Ctx>({ lang: 'en', route: 'home' });

export function LangProvider({ lang, route, children }: Ctx & { children: React.ReactNode }) {
  return <LangContext.Provider value={{ lang, route }}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext).lang;
export const useRoute = () => useContext(LangContext).route;
