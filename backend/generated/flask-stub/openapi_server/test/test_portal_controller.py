import unittest

from flask import json

from openapi_server.models.add_comment_request import AddCommentRequest  # noqa: E501
from openapi_server.models.appointment import Appointment  # noqa: E501
from openapi_server.models.comment import Comment  # noqa: E501
from openapi_server.models.error_response import ErrorResponse  # noqa: E501
from openapi_server.models.status_info import StatusInfo  # noqa: E501
from openapi_server.test import BaseTestCase


class TestPortalController(BaseTestCase):
    """PortalController integration test stubs"""

    def test_add_comment(self):
        """Test case for add_comment

        Add a comment or reply
        """
        add_comment_request = AddCommentRequest()
        headers = { 
            'Accept': 'application/json',
            'Content-Type': 'application/json',
            'Authorization': 'Bearer special-key',
        }
        response = self.client.open(
            '/applications/{application_id}/comments'.format(application_id='application_id_example'),
            method='POST',
            headers=headers,
            data=json.dumps(add_comment_request),
            content_type='application/json')
        self.assert200(response,
                       'Response body is : ' + response.data.decode('utf-8'))

    def test_get_appointment(self):
        """Test case for get_appointment

        Biometric appointment, once given by the Ausländerbehörde
        """
        headers = { 
            'Accept': 'application/json',
            'Authorization': 'Bearer special-key',
        }
        response = self.client.open(
            '/applications/{application_id}/appointment'.format(application_id='application_id_example'),
            method='GET',
            headers=headers)
        self.assert200(response,
                       'Response body is : ' + response.data.decode('utf-8'))

    def test_get_status(self):
        """Test case for get_status

        Status timeline and next step (Home page)
        """
        headers = { 
            'Accept': 'application/json',
            'Authorization': 'Bearer special-key',
        }
        response = self.client.open(
            '/applications/{application_id}/status'.format(application_id='application_id_example'),
            method='GET',
            headers=headers)
        self.assert200(response,
                       'Response body is : ' + response.data.decode('utf-8'))

    def test_list_comments(self):
        """Test case for list_comments

        Comments between student and Ausländerbehörde
        """
        headers = { 
            'Accept': 'application/json',
            'Authorization': 'Bearer special-key',
        }
        response = self.client.open(
            '/applications/{application_id}/comments'.format(application_id='application_id_example'),
            method='GET',
            headers=headers)
        self.assert200(response,
                       'Response body is : ' + response.data.decode('utf-8'))


if __name__ == '__main__':
    unittest.main()
