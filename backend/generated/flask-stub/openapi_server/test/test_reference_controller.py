import unittest

from flask import json

from openapi_server.models.checklist import Checklist  # noqa: E501
from openapi_server.models.city import City  # noqa: E501
from openapi_server.models.error_response import ErrorResponse  # noqa: E501
from openapi_server.models.process_type import ProcessType  # noqa: E501
from openapi_server.test import BaseTestCase


class TestReferenceController(BaseTestCase):
    """ReferenceController integration test stubs"""

    def test_get_checklist(self):
        """Test case for get_checklist

        Required documents and deadlines for a city and process
        """
        query_string = [('process', ProcessType())]
        headers = { 
            'Accept': 'application/json',
            'Authorization': 'Bearer special-key',
        }
        response = self.client.open(
            '/cities/{city_id}/checklist'.format(city_id='darmstadt'),
            method='GET',
            headers=headers,
            query_string=query_string)
        self.assert200(response,
                       'Response body is : ' + response.data.decode('utf-8'))

    def test_list_cities(self):
        """Test case for list_cities

        List supported cities (Start page)
        """
        headers = { 
            'Accept': 'application/json',
            'Authorization': 'Bearer special-key',
        }
        response = self.client.open(
            '/cities',
            method='GET',
            headers=headers)
        self.assert200(response,
                       'Response body is : ' + response.data.decode('utf-8'))


if __name__ == '__main__':
    unittest.main()
