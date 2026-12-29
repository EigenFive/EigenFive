import flask
from typing import Dict
from typing import Tuple
from typing import Union

from openapi_server.models.admin_add_comment_request import AdminAddCommentRequest  # noqa: E501
from openapi_server.models.admin_application_detail import AdminApplicationDetail  # noqa: E501
from openapi_server.models.admin_application_summary import AdminApplicationSummary  # noqa: E501
from openapi_server.models.ai_check_level import AiCheckLevel  # noqa: E501
from openapi_server.models.application_status import ApplicationStatus  # noqa: E501
from openapi_server.models.appointment import Appointment  # noqa: E501
from openapi_server.models.comment import Comment  # noqa: E501
from openapi_server.models.error_response import ErrorResponse  # noqa: E501
from openapi_server.models.process_type import ProcessType  # noqa: E501
from openapi_server import util


def admin_add_comment(application_id, body):  # noqa: E501
    """Send a comment to the student. Sets the status to waiting_for_student

     # noqa: E501

    :param application_id: 
    :type application_id: str
    :param admin_add_comment_request: 
    :type admin_add_comment_request: dict | bytes

    :rtype: Union[Comment, Tuple[Comment, int], Tuple[Comment, int, Dict[str, str]]
    """
    admin_add_comment_request = body
    if flask.request.is_json:
        admin_add_comment_request = AdminAddCommentRequest.from_dict(flask.request.get_json())  # noqa: E501
    return 'do some magic!'


def admin_application_counts():  # noqa: E501
    """Counts per status for the cards above the list

     # noqa: E501


    :rtype: Union[Dict[str, int], Tuple[Dict[str, int], int], Tuple[Dict[str, int], int, Dict[str, str]]
    """
    return 'do some magic!'


def admin_download_document(application_id, document_id):  # noqa: E501
    """Open or download an uploaded file (Open file button)

     # noqa: E501

    :param application_id: 
    :type application_id: str
    :param document_id: 
    :type document_id: str

    :rtype: Union[file, Tuple[file, int], Tuple[file, int, Dict[str, str]]
    """
    return 'do some magic!'


def admin_get_application(application_id):  # noqa: E501
    """One application with documents, applicant data, comments and appointment (Review page)

     # noqa: E501

    :param application_id: 
    :type application_id: str

    :rtype: Union[AdminApplicationDetail, Tuple[AdminApplicationDetail, int], Tuple[AdminApplicationDetail, int, Dict[str, str]]
    """
    return 'do some magic!'


def admin_list_applications(q=None, status=None, ai_check=None, city=None, process=None):  # noqa: E501
    """Review list with search and filters (Applications to review)

     # noqa: E501

    :param q: Search in ID, name, type, city and status
    :type q: str
    :param status: 
    :type status: dict | bytes
    :param ai_check: 
    :type ai_check: dict | bytes
    :param city: 
    :type city: str
    :param process: 
    :type process: dict | bytes

    :rtype: Union[List[AdminApplicationSummary], Tuple[List[AdminApplicationSummary], int], Tuple[List[AdminApplicationSummary], int, Dict[str, str]]
    """
    if isinstance(status, dict):
        status = ApplicationStatus.from_dict(status)  # noqa: E501
    if isinstance(ai_check, dict):
        ai_check = AiCheckLevel.from_dict(ai_check)  # noqa: E501
    if isinstance(process, dict):
        process = ProcessType.from_dict(process)  # noqa: E501
    return 'do some magic!'


def admin_set_appointment(application_id, body):  # noqa: E501
    """Set or change the biometric appointment. Sets the status to appointment_set

     # noqa: E501

    :param application_id: 
    :type application_id: str
    :param appointment: 
    :type appointment: dict | bytes

    :rtype: Union[Appointment, Tuple[Appointment, int], Tuple[Appointment, int, Dict[str, str]]
    """
    appointment = body
    if flask.request.is_json:
        appointment = Appointment.from_dict(flask.request.get_json())  # noqa: E501
    return 'do some magic!'
