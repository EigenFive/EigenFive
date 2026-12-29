import unittest

from flask import json

from openapi_server.models.error_response import ErrorResponse  # noqa: E501
from openapi_server.models.model_field import ModelField  # noqa: E501
from openapi_server.models.question import Question  # noqa: E501
from openapi_server.models.save_answers_request import SaveAnswersRequest  # noqa: E501
from openapi_server.test import BaseTestCase


class TestQuestionsController(BaseTestCase):
    """QuestionsController integration test stubs"""

    def test_list_questions(self):
        """Test case for list_questions

        Questions still open after scanning (Interview page)
        """
        headers = { 
            'Accept': 'application/json',
            'Authorization': 'Bearer special-key',
        }
        response = self.client.open(
            '/applications/{application_id}/questions'.format(application_id='application_id_example'),
            method='GET',
            headers=headers)
        self.assert200(response,
                       'Response body is : ' + response.data.decode('utf-8'))

    def test_save_answers(self):
        """Test case for save_answers

        Save answers to the interview questions
        """
        save_answers_request = SaveAnswersRequest()
        headers = { 
            'Accept': 'application/json',
            'Content-Type': 'application/json',
            'Authorization': 'Bearer special-key',
        }
        response = self.client.open(
            '/applications/{application_id}/answers'.format(application_id='application_id_example'),
            method='PUT',
            headers=headers,
            data=json.dumps(save_answers_request),
            content_type='application/json')
        self.assert200(response,
                       'Response body is : ' + response.data.decode('utf-8'))


if __name__ == '__main__':
    unittest.main()
