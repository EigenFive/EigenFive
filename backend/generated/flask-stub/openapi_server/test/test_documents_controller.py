import unittest

from flask import json

from openapi_server.models.document import Document  # noqa: E501
from openapi_server.models.document_type import DocumentType  # noqa: E501
from openapi_server.models.error_response import ErrorResponse  # noqa: E501
from openapi_server.test import BaseTestCase


class TestDocumentsController(BaseTestCase):
    """DocumentsController integration test stubs"""

    def test_delete_document(self):
        """Test case for delete_document

        Remove an uploaded document
        """
        headers = { 
            'Accept': 'application/json',
            'Authorization': 'Bearer special-key',
        }
        response = self.client.open(
            '/applications/{application_id}/documents/{document_id}'.format(application_id='application_id_example', document_id='document_id_example'),
            method='DELETE',
            headers=headers)
        self.assert200(response,
                       'Response body is : ' + response.data.decode('utf-8'))

    def test_get_document(self):
        """Test case for get_document

        Get one document with extracted fields and checks
        """
        headers = { 
            'Accept': 'application/json',
            'Authorization': 'Bearer special-key',
        }
        response = self.client.open(
            '/applications/{application_id}/documents/{document_id}'.format(application_id='application_id_example', document_id='document_id_example'),
            method='GET',
            headers=headers)
        self.assert200(response,
                       'Response body is : ' + response.data.decode('utf-8'))

    def test_list_documents(self):
        """Test case for list_documents

        List uploaded documents
        """
        headers = { 
            'Accept': 'application/json',
            'Authorization': 'Bearer special-key',
        }
        response = self.client.open(
            '/applications/{application_id}/documents'.format(application_id='application_id_example'),
            method='GET',
            headers=headers)
        self.assert200(response,
                       'Response body is : ' + response.data.decode('utf-8'))

    @unittest.skip("multipart/form-data not supported by Connexion")
    def test_upload_document(self):
        """Test case for upload_document

        Upload a document; backend runs OCR and the AI check (Upload page)
        """
        headers = { 
            'Accept': 'application/json',
            'Content-Type': 'multipart/form-data',
            'Authorization': 'Bearer special-key',
        }
        data = { 'file': '/path/to/file',
                    'type': DocumentType() }
        response = self.client.open(
            '/applications/{application_id}/documents'.format(application_id='application_id_example'),
            method='POST',
            headers=headers,
            data=data,
            content_type='multipart/form-data')
        self.assert200(response,
                       'Response body is : ' + response.data.decode('utf-8'))


if __name__ == '__main__':
    unittest.main()
