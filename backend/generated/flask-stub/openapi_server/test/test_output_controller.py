import unittest

from flask import json

from openapi_server.models.error_response import ErrorResponse  # noqa: E501
from openapi_server.models.get_email_draft200_response import GetEmailDraft200Response  # noqa: E501
from openapi_server.test import BaseTestCase


class TestOutputController(BaseTestCase):
    """OutputController integration test stubs"""

    def test_download_pdf(self):
        """Test case for download_pdf

        Download the filled application as PDF (Result page)
        """
        headers = { 
            'Accept': 'application/json',
            'Authorization': 'Bearer special-key',
        }
        response = self.client.open(
            '/applications/{application_id}/pdf'.format(application_id='application_id_example'),
            method='GET',
            headers=headers)
        self.assert200(response,
                       'Response body is : ' + response.data.decode('utf-8'))

    def test_get_email_draft(self):
        """Test case for get_email_draft

        Email draft to the Ausländerbehörde (Result page)
        """
        headers = { 
            'Accept': 'application/json',
            'Authorization': 'Bearer special-key',
        }
        response = self.client.open(
            '/applications/{application_id}/email-draft'.format(application_id='application_id_example'),
            method='GET',
            headers=headers)
        self.assert200(response,
                       'Response body is : ' + response.data.decode('utf-8'))


if __name__ == '__main__':
    unittest.main()
