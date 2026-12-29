import unittest

from flask import json

from openapi_server.models.application import Application  # noqa: E501
from openapi_server.models.checklist_state import ChecklistState  # noqa: E501
from openapi_server.models.create_application_request import CreateApplicationRequest  # noqa: E501
from openapi_server.models.error_response import ErrorResponse  # noqa: E501
from openapi_server.models.save_application_checklist_request import SaveApplicationChecklistRequest  # noqa: E501
from openapi_server.models.update_application_request import UpdateApplicationRequest  # noqa: E501
from openapi_server.test import BaseTestCase


class TestApplicationsController(BaseTestCase):
    """ApplicationsController integration test stubs"""

    def test_create_application(self):
        """Test case for create_application

        Start an application (Start page)
        """
        create_application_request = CreateApplicationRequest()
        headers = { 
            'Accept': 'application/json',
            'Content-Type': 'application/json',
            'Authorization': 'Bearer special-key',
        }
        response = self.client.open(
            '/applications',
            method='POST',
            headers=headers,
            data=json.dumps(create_application_request),
            content_type='application/json')
        self.assert200(response,
                       'Response body is : ' + response.data.decode('utf-8'))

    def test_get_application(self):
        """Test case for get_application

        Get one application with status
        """
        headers = { 
            'Accept': 'application/json',
            'Authorization': 'Bearer special-key',
        }
        response = self.client.open(
            '/applications/{application_id}'.format(application_id='application_id_example'),
            method='GET',
            headers=headers)
        self.assert200(response,
                       'Response body is : ' + response.data.decode('utf-8'))

    def test_get_application_checklist(self):
        """Test case for get_application_checklist

        Checklist with my ticked items (basic option)
        """
        headers = { 
            'Accept': 'application/json',
            'Authorization': 'Bearer special-key',
        }
        response = self.client.open(
            '/applications/{application_id}/checklist'.format(application_id='application_id_example'),
            method='GET',
            headers=headers)
        self.assert200(response,
                       'Response body is : ' + response.data.decode('utf-8'))

    def test_list_applications(self):
        """Test case for list_applications

        List my applications (Home page)
        """
        headers = { 
            'Accept': 'application/json',
            'Authorization': 'Bearer special-key',
        }
        response = self.client.open(
            '/applications',
            method='GET',
            headers=headers)
        self.assert200(response,
                       'Response body is : ' + response.data.decode('utf-8'))

    def test_save_application_checklist(self):
        """Test case for save_application_checklist

        Save ticked checklist items
        """
        save_application_checklist_request = SaveApplicationChecklistRequest()
        headers = { 
            'Accept': 'application/json',
            'Content-Type': 'application/json',
            'Authorization': 'Bearer special-key',
        }
        response = self.client.open(
            '/applications/{application_id}/checklist'.format(application_id='application_id_example'),
            method='PUT',
            headers=headers,
            data=json.dumps(save_application_checklist_request),
            content_type='application/json')
        self.assert200(response,
                       'Response body is : ' + response.data.decode('utf-8'))

    def test_update_application(self):
        """Test case for update_application

        Update city, permit expiry date or process
        """
        update_application_request = UpdateApplicationRequest()
        headers = { 
            'Accept': 'application/json',
            'Content-Type': 'application/json',
            'Authorization': 'Bearer special-key',
        }
        response = self.client.open(
            '/applications/{application_id}'.format(application_id='application_id_example'),
            method='PATCH',
            headers=headers,
            data=json.dumps(update_application_request),
            content_type='application/json')
        self.assert200(response,
                       'Response body is : ' + response.data.decode('utf-8'))


if __name__ == '__main__':
    unittest.main()
