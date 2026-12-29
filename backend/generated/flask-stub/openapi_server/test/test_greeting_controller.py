import unittest

from flask import json

from openapi_server.models.error_response import ErrorResponse  # noqa: E501
from openapi_server.models.greeting_response import GreetingResponse  # noqa: E501
from openapi_server.test import BaseTestCase


class TestGreetingController(BaseTestCase):
    """GreetingController integration test stubs"""

    def test_say_hello(self):
        """Test case for say_hello

        Say hello to a user
        """
        query_string = [('name', 'Alice')]
        headers = { 
            'Accept': 'application/json',
        }
        response = self.client.open(
            '/hello',
            method='GET',
            headers=headers,
            query_string=query_string)
        self.assert200(response,
                       'Response body is : ' + response.data.decode('utf-8'))


if __name__ == '__main__':
    unittest.main()
