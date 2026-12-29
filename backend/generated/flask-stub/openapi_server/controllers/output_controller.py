import flask
from typing import Dict
from typing import Tuple
from typing import Union

from openapi_server.models.error_response import ErrorResponse  # noqa: E501
from openapi_server.models.get_email_draft200_response import GetEmailDraft200Response  # noqa: E501
from openapi_server import util


def download_pdf(application_id):  # noqa: E501
    """Download the filled application as PDF (Result page)

     # noqa: E501

    :param application_id: 
    :type application_id: str

    :rtype: Union[file, Tuple[file, int], Tuple[file, int, Dict[str, str]]
    """
    return 'do some magic!'


def get_email_draft(application_id):  # noqa: E501
    """Email draft to the Ausländerbehörde (Result page)

     # noqa: E501

    :param application_id: 
    :type application_id: str

    :rtype: Union[GetEmailDraft200Response, Tuple[GetEmailDraft200Response, int], Tuple[GetEmailDraft200Response, int, Dict[str, str]]
    """
    return 'do some magic!'
