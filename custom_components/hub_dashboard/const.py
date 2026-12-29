"""Constants for Hub Dashboard."""

from typing import Final

DOMAIN: Final = "hub_dashboard"

PANEL_URL_PATH: Final = "hub-dashboard"
PANEL_TITLE: Final = "Hub Dashboard"
PANEL_ICON: Final = "mdi:view-dashboard"
PANEL_ELEMENT: Final = "hd-panel"

STATIC_URL: Final = "/hub_dashboard_static"
FRONTEND_DIR: Final = "frontend"

DATA_STATIC_REGISTERED: Final = f"{DOMAIN}_static_registered"


def frontend_filename(version: str) -> str:
    """Return the file name of the built panel for a version."""
    return f"hub-dashboard-{version}.js"

DATA_CONFIG_STORE: Final = f"{DOMAIN}_config_store"

CONFIG_STORAGE_KEY: Final = f"{DOMAIN}.config"
CONFIG_STORAGE_VERSION: Final = 2

# Marks an exported configuration file, so an import can tell it from any other JSON.
EXPORT_FORMAT: Final = "hub_dashboard"
