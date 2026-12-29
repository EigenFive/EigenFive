import flask
from typing import Dict
from typing import Tuple
from typing import Union

from openapi_server.models.error_response import ErrorResponse  # noqa: E501
from openapi_server.models.model_field import ModelField  # noqa: E501
from openapi_server.models.question import Question  # noqa: E501
from openapi_server.models.save_answers_request import SaveAnswersRequest  # noqa: E501
from openapi_server import util


def list_questions(application_id):  # noqa: E501
    """Questions still open after scanning (Interview page)

    Only fields that could not be read from the documents are returned. # noqa: E501

    :param application_id: 
    :type application_id: str

    :rtype: Union[List[Question], Tuple[List[Question], int], Tuple[List[Question], int, Dict[str, str]]
    """
    return 'do some magic!'


def save_answers(application_id, body):  # noqa: E501
    """Save answers to the interview questions

     # noqa: E501

    :param application_id: 
    :type application_id: str
    :param save_answers_request: 
    :type save_answers_request: dict | bytes

    :rtype: Union[List[ModelField], Tuple[List[ModelField], int], Tuple[List[ModelField], int, Dict[str, str]]
    """
    save_answers_request = body
    if flask.request.is_json:
        save_answers_request = SaveAnswersRequest.from_dict(flask.request.get_json())  # noqa: E501
    return 'do some magic!'
