import flask
from typing import Dict
from typing import Tuple
from typing import Union

from openapi_server.models.application import Application  # noqa: E501
from openapi_server.models.checklist_state import ChecklistState  # noqa: E501
from openapi_server.models.create_application_request import CreateApplicationRequest  # noqa: E501
from openapi_server.models.error_response import ErrorResponse  # noqa: E501
from openapi_server.models.save_application_checklist_request import SaveApplicationChecklistRequest  # noqa: E501
from openapi_server.models.update_application_request import UpdateApplicationRequest  # noqa: E501
from openapi_server import util


def create_application(body):  # noqa: E501
    """Start an application (Start page)

     # noqa: E501

    :param create_application_request: 
    :type create_application_request: dict | bytes

    :rtype: Union[Application, Tuple[Application, int], Tuple[Application, int, Dict[str, str]]
    """
    create_application_request = body
    if flask.request.is_json:
        create_application_request = CreateApplicationRequest.from_dict(flask.request.get_json())  # noqa: E501
    return 'do some magic!'


def get_application(application_id):  # noqa: E501
    """Get one application with status

     # noqa: E501

    :param application_id: 
    :type application_id: str

    :rtype: Union[Application, Tuple[Application, int], Tuple[Application, int, Dict[str, str]]
    """
    return 'do some magic!'


def get_application_checklist(application_id):  # noqa: E501
    """Checklist with my ticked items (basic option)

     # noqa: E501

    :param application_id: 
    :type application_id: str

    :rtype: Union[ChecklistState, Tuple[ChecklistState, int], Tuple[ChecklistState, int, Dict[str, str]]
    """
    return 'do some magic!'


def list_applications():  # noqa: E501
    """List my applications (Home page)

     # noqa: E501


    :rtype: Union[List[Application], Tuple[List[Application], int], Tuple[List[Application], int, Dict[str, str]]
    """
    return 'do some magic!'


def save_application_checklist(application_id, body):  # noqa: E501
    """Save ticked checklist items

     # noqa: E501

    :param application_id: 
    :type application_id: str
    :param save_application_checklist_request: 
    :type save_application_checklist_request: dict | bytes

    :rtype: Union[ChecklistState, Tuple[ChecklistState, int], Tuple[ChecklistState, int, Dict[str, str]]
    """
    save_application_checklist_request = body
    if flask.request.is_json:
        save_application_checklist_request = SaveApplicationChecklistRequest.from_dict(flask.request.get_json())  # noqa: E501
    return 'do some magic!'


def update_application(application_id, body):  # noqa: E501
    """Update city, permit expiry date or process

     # noqa: E501

    :param application_id: 
    :type application_id: str
    :param update_application_request: 
    :type update_application_request: dict | bytes

    :rtype: Union[Application, Tuple[Application, int], Tuple[Application, int, Dict[str, str]]
    """
    update_application_request = body
    if flask.request.is_json:
        update_application_request = UpdateApplicationRequest.from_dict(flask.request.get_json())  # noqa: E501
    return 'do some magic!'
