import unittest

from flask import json

from openapi_server.models.admin_add_comment_request import AdminAddCommentRequest  # noqa: E501
from openapi_server.models.admin_application_detail import AdminApplicationDetail  # noqa: E501
from openapi_server.models.admin_application_summary import AdminApplicationSummary  # noqa: E501
from openapi_server.models.ai_check_level import AiCheckLevel  # noqa: E501
from openapi_server.models.application_status import ApplicationStatus  # noqa: E501
from openapi_server.models.appointment import Appointment  # noqa: E501
from openapi_server.models.comment import Comment  # noqa: E501
from openapi_server.models.error_response import ErrorResponse  # noqa: E501
from openapi_server.models.process_type import ProcessType  # noqa: E501
from openapi_server.test import BaseTestCase


class TestAdminController(BaseTestCase):
    """AdminController integration test stubs"""

    def test_admin_add_comment(self):
        """Test case for admin_add_comment

        Send a comment to the student. Sets the status to waiting_for_student
        """
        admin_add_comment_request = AdminAddCommentRequest()
        headers = { 
            'Accept': 'application/json',
            'Content-Type': 'application/json',
            'Authorization': 'Bearer special-key',
        }
        response = self.client.open(
            '/admin/applications/{application_id}/comments'.format(application_id='application_id_example'),
            method='POST',
            headers=headers,
            data=json.dumps(admin_add_comment_request),
            content_type='application/json')
        self.assert200(response,
                       'Response body is : ' + response.data.decode('utf-8'))

    def test_admin_application_counts(self):
        """Test case for admin_application_counts

        Counts per status for the cards above the list
        """
        headers = { 
            'Accept': 'application/json',
            'Authorization': 'Bearer special-key',
        }
        response = self.client.open(
            '/admin/application-counts',
            method='GET',
            headers=headers)
        self.assert200(response,
                       'Response body is : ' + response.data.decode('utf-8'))

    def test_admin_download_document(self):
        """Test case for admin_download_document

        Open or download an uploaded file (Open file button)
        """
        headers = { 
            'Accept': 'application/json',
            'Authorization': 'Bearer special-key',
        }
        response = self.client.open(
            '/admin/applications/{application_id}/documents/{document_id}/file'.format(application_id='application_id_example', document_id='document_id_example'),
            method='GET',
            headers=headers)
        self.assert200(response,
                       'Response body is : ' + response.data.decode('utf-8'))

    def test_admin_get_application(self):
        """Test case for admin_get_application

        One application with documents, applicant data, comments and appointment (Review page)
        """
        headers = { 
            'Accept': 'application/json',
            'Authorization': 'Bearer special-key',
        }
        response = self.client.open(
            '/admin/applications/{application_id}'.format(application_id='application_id_example'),
            method='GET',
            headers=headers)
        self.assert200(response,
                       'Response body is : ' + response.data.decode('utf-8'))

    def test_admin_list_applications(self):
        """Test case for admin_list_applications

        Review list with search and filters (Applications to review)
        """
        query_string = [('q', 'q_example'),
                        ('status', ApplicationStatus()),
                        ('aiCheck', AiCheckLevel()),
                        ('city', 'city_example'),
                        ('process', ProcessType())]
        headers = { 
            'Accept': 'application/json',
            'Authorization': 'Bearer special-key',
        }
        response = self.client.open(
            '/admin/applications',
            method='GET',
            headers=headers,
            query_string=query_string)
        self.assert200(response,
                       'Response body is : ' + response.data.decode('utf-8'))

    def test_admin_set_appointment(self):
        """Test case for admin_set_appointment

        Set or change the biometric appointment. Sets the status to appointment_set
        """
        appointment = {"date":"2027-01-14","time":"10:30","place":"Darmstadt foreigners’ office","notes":"notes"}
        headers = { 
            'Accept': 'application/json',
            'Content-Type': 'application/json',
            'Authorization': 'Bearer special-key',
        }
        response = self.client.open(
            '/admin/applications/{application_id}/appointment'.format(application_id='application_id_example'),
            method='PUT',
            headers=headers,
            data=json.dumps(appointment),
            content_type='application/json')
        self.assert200(response,
                       'Response body is : ' + response.data.decode('utf-8'))


if __name__ == '__main__':
    unittest.main()
