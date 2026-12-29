import unittest

from flask import json

from openapi_server.models.application import Application  # noqa: E501
from openapi_server.models.error_response import ErrorResponse  # noqa: E501
from openapi_server.models.model_field import ModelField  # noqa: E501
from openapi_server.models.update_field_request import UpdateFieldRequest  # noqa: E501
from openapi_server.test import BaseTestCase


class TestReviewController(BaseTestCase):
    """ReviewController integration test stubs"""

    def test_list_fields(self):
        """Test case for list_fields

        All form fields with value, source tag and confidence (Review page)
        """
        headers = { 
            'Accept': 'application/json',
            'Authorization': 'Bearer special-key',
        }
        response = self.client.open(
            '/applications/{application_id}/fields'.format(application_id='application_id_example'),
            method='GET',
            headers=headers)
        self.assert200(response,
                       'Response body is : ' + response.data.decode('utf-8'))

    def test_submit_application(self):
        """Test case for submit_application

        Confirm everything and send the application for AI check and review
        """
        headers = { 
            'Accept': 'application/json',
            'Authorization': 'Bearer special-key',
        }
        response = self.client.open(
            '/applications/{application_id}/submit'.format(application_id='application_id_example'),
            method='POST',
            headers=headers)
        self.assert200(response,
                       'Response body is : ' + response.data.decode('utf-8'))

    def test_update_field(self):
        """Test case for update_field

        Edit or confirm one field
        """
        update_field_request = UpdateFieldRequest()
        headers = { 
            'Accept': 'application/json',
            'Content-Type': 'application/json',
            'Authorization': 'Bearer special-key',
        }
        response = self.client.open(
            '/applications/{application_id}/fields/{field_key}'.format(application_id='application_id_example', field_key='passport_number'),
            method='PATCH',
            headers=headers,
            data=json.dumps(update_field_request),
            content_type='application/json')
        self.assert200(response,
                       'Response body is : ' + response.data.decode('utf-8'))


if __name__ == '__main__':
    unittest.main()
