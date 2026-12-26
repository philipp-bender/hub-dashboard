"""Fixtures for Hub Dashboard tests."""

import pytest
from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.hub_dashboard.const import DOMAIN


@pytest.fixture(autouse=True)
def auto_enable_custom_integrations(enable_custom_integrations):
    """Load the integration from custom_components."""
    return


@pytest.fixture
def config_entry() -> MockConfigEntry:
    """The single Hub Dashboard config entry."""
    return MockConfigEntry(domain=DOMAIN, title="Hub Dashboard", data={})
