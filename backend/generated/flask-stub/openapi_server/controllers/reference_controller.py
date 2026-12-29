import flask
from typing import Dict
from typing import Tuple
from typing import Union

from openapi_server.models.checklist import Checklist  # noqa: E501
from openapi_server.models.city import City  # noqa: E501
from openapi_server.models.error_response import ErrorResponse  # noqa: E501
from openapi_server.models.process_type import ProcessType  # noqa: E501
from openapi_server import util


def get_checklist(city_id, process):  # noqa: E501
    """Required documents and deadlines for a city and process

     # noqa: E501

    :param city_id: 
    :type city_id: str
    :param process: 
    :type process: dict | bytes

    :rtype: Union[Checklist, Tuple[Checklist, int], Tuple[Checklist, int, Dict[str, str]]
    """
    if isinstance(process, dict):
        process = ProcessType.from_dict(process)  # noqa: E501
    return 'do some magic!'


def list_cities():  # noqa: E501
    """List supported cities (Start page)

     # noqa: E501


    :rtype: Union[List[City], Tuple[List[City], int], Tuple[List[City], int, Dict[str, str]]
    """
    return 'do some magic!'
