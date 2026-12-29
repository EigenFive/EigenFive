import flask
from typing import Dict
from typing import Tuple
from typing import Union

from openapi_server.models.application import Application  # noqa: E501
from openapi_server.models.error_response import ErrorResponse  # noqa: E501
from openapi_server.models.model_field import ModelField  # noqa: E501
from openapi_server.models.update_field_request import UpdateFieldRequest  # noqa: E501
from openapi_server import util


def list_fields(application_id):  # noqa: E501
    """All form fields with value, source tag and confidence (Review page)

     # noqa: E501

    :param application_id: 
    :type application_id: str

    :rtype: Union[List[ModelField], Tuple[List[ModelField], int], Tuple[List[ModelField], int, Dict[str, str]]
    """
    return 'do some magic!'


def submit_application(application_id):  # noqa: E501
    """Confirm everything and send the application for AI check and review

     # noqa: E501

    :param application_id: 
    :type application_id: str

    :rtype: Union[Application, Tuple[Application, int], Tuple[Application, int, Dict[str, str]]
    """
    return 'do some magic!'


def update_field(application_id, field_key, body):  # noqa: E501
    """Edit or confirm one field

     # noqa: E501

    :param application_id: 
    :type application_id: str
    :param field_key: 
    :type field_key: str
    :param update_field_request: 
    :type update_field_request: dict | bytes

    :rtype: Union[ModelField, Tuple[ModelField, int], Tuple[ModelField, int, Dict[str, str]]
    """
    update_field_request = body
    if flask.request.is_json:
        update_field_request = UpdateFieldRequest.from_dict(flask.request.get_json())  # noqa: E501
    return 'do some magic!'
