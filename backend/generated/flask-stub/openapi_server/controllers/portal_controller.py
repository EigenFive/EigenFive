import flask
from typing import Dict
from typing import Tuple
from typing import Union

from openapi_server.models.add_comment_request import AddCommentRequest  # noqa: E501
from openapi_server.models.appointment import Appointment  # noqa: E501
from openapi_server.models.comment import Comment  # noqa: E501
from openapi_server.models.error_response import ErrorResponse  # noqa: E501
from openapi_server.models.status_info import StatusInfo  # noqa: E501
from openapi_server import util


def add_comment(application_id, body):  # noqa: E501
    """Add a comment or reply

     # noqa: E501

    :param application_id: 
    :type application_id: str
    :param add_comment_request: 
    :type add_comment_request: dict | bytes

    :rtype: Union[Comment, Tuple[Comment, int], Tuple[Comment, int, Dict[str, str]]
    """
    add_comment_request = body
    if flask.request.is_json:
        add_comment_request = AddCommentRequest.from_dict(flask.request.get_json())  # noqa: E501
    return 'do some magic!'


def get_appointment(application_id):  # noqa: E501
    """Biometric appointment, once given by the Ausländerbehörde

     # noqa: E501

    :param application_id: 
    :type application_id: str

    :rtype: Union[Appointment, Tuple[Appointment, int], Tuple[Appointment, int, Dict[str, str]]
    """
    return 'do some magic!'


def get_status(application_id):  # noqa: E501
    """Status timeline and next step (Home page)

     # noqa: E501

    :param application_id: 
    :type application_id: str

    :rtype: Union[StatusInfo, Tuple[StatusInfo, int], Tuple[StatusInfo, int, Dict[str, str]]
    """
    return 'do some magic!'


def list_comments(application_id):  # noqa: E501
    """Comments between student and Ausländerbehörde

     # noqa: E501

    :param application_id: 
    :type application_id: str

    :rtype: Union[List[Comment], Tuple[List[Comment], int], Tuple[List[Comment], int, Dict[str, str]]
    """
    return 'do some magic!'
