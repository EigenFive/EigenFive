import flask
from typing import Dict
from typing import Tuple
from typing import Union

from openapi_server.models.error_response import ErrorResponse  # noqa: E501
from openapi_server.models.login_request import LoginRequest  # noqa: E501
from openapi_server.models.login_response import LoginResponse  # noqa: E501
from openapi_server.models.user import User  # noqa: E501
from openapi_server import util


def get_me():  # noqa: E501
    """Current user, used to restore the session

     # noqa: E501


    :rtype: Union[User, Tuple[User, int], Tuple[User, int, Dict[str, str]]
    """
    return 'do some magic!'


def login(body):  # noqa: E501
    """Sign in as applicant or administrator (Login page)

     # noqa: E501

    :param login_request: 
    :type login_request: dict | bytes

    :rtype: Union[LoginResponse, Tuple[LoginResponse, int], Tuple[LoginResponse, int, Dict[str, str]]
    """
    login_request = body
    if flask.request.is_json:
        login_request = LoginRequest.from_dict(flask.request.get_json())  # noqa: E501
    return 'do some magic!'


def logout():  # noqa: E501
    """Sign out (Log out button)

     # noqa: E501


    :rtype: Union[None, Tuple[None, int], Tuple[None, int, Dict[str, str]]
    """
    return 'do some magic!'
