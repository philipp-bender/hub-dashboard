# Hub Dashboard

A Home Assistant dashboard that presents the home room by room in a fixed, recognisable layout.

## Language

**Raum** (room):
A Home Assistant area, as shown in the dashboard.
_Avoid_: Bereich, Zimmer, Area (in UI text)

**Raumansicht** (room view):
The full page that shows one Raum in the hub layout. There is one Raumansicht per Raum.
_Avoid_: Panel, Raum-Panel, Seite

**Themenseite** (topic page):
A page about one topic that spans several Räume, such as automations, ventilation or energy, rather than about a single Raum. It is either built in, with content that fills itself (energy), or free, put together by the user.
_Avoid_: Sonderseite, Spezialseite

**Startseite** (start page):
The free Themenseite the user has marked to open first.
_Avoid_: Home, Übersicht, Dashboard (for this page)

**Schnellnavigation** (quick navigation):
The row of room buttons in the sidebar that jumps straight to a Raumansicht.
_Avoid_: Quick-Nav, Sidebar-Navigation

**Navigationsmenü** (navigation menu):
The menu opened from the sidebar's menu button, listing every Raumansicht by floor and every Themenseite.
_Avoid_: Navigations-Modal, Menü-Modal

**Status-Chip** (status chip):
A small summary of one state of the whole house, such as lights on or windows open, shown in the footer.
_Avoid_: Haus-Status-Chip, Badge

**Ausschalt-Timer** (off timer):
A chosen time after which a light or switch turns itself off.
_Avoid_: Timer (that is a Home Assistant timer helper), Sleep-Timer
