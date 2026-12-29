import flask
from typing import Dict
from typing import Tuple
from typing import Union

from openapi_server.models.error_response import ErrorResponse  # noqa: E501
from openapi_server.models.greeting_response import GreetingResponse  # noqa: E501
from openapi_server import util


def say_hello(name):  # noqa: E501
    """Say hello to a user

     # noqa: E501

    :param name: Name of the user to greet
    :type name: str

    :rtype: Union[GreetingResponse, Tuple[GreetingResponse, int], Tuple[GreetingResponse, int, Dict[str, str]]
    """
    return 'do some magic!'
