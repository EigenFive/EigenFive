import flask
from typing import Dict
from typing import Tuple
from typing import Union

from openapi_server.models.document import Document  # noqa: E501
from openapi_server.models.document_type import DocumentType  # noqa: E501
from openapi_server.models.error_response import ErrorResponse  # noqa: E501
from openapi_server import util


def delete_document(application_id, document_id):  # noqa: E501
    """Remove an uploaded document

     # noqa: E501

    :param application_id: 
    :type application_id: str
    :param document_id: 
    :type document_id: str

    :rtype: Union[None, Tuple[None, int], Tuple[None, int, Dict[str, str]]
    """
    return 'do some magic!'


def get_document(application_id, document_id):  # noqa: E501
    """Get one document with extracted fields and checks

     # noqa: E501

    :param application_id: 
    :type application_id: str
    :param document_id: 
    :type document_id: str

    :rtype: Union[Document, Tuple[Document, int], Tuple[Document, int, Dict[str, str]]
    """
    return 'do some magic!'


def list_documents(application_id):  # noqa: E501
    """List uploaded documents

     # noqa: E501

    :param application_id: 
    :type application_id: str

    :rtype: Union[List[Document], Tuple[List[Document], int], Tuple[List[Document], int, Dict[str, str]]
    """
    return 'do some magic!'


def upload_document(application_id, file, body):  # noqa: E501
    """Upload a document; backend runs OCR and the AI check (Upload page)

     # noqa: E501

    :param application_id: 
    :type application_id: str
    :param file: 
    :type file: str
    :param body: Form fields: type (dict | bytes)
    :type body: dict

    :rtype: Union[Document, Tuple[Document, int], Tuple[Document, int, Dict[str, str]]
    """
    _form_body = body or {}
    type_ = _form_body.get('type')
    if isinstance(type_, dict):
        type_ = DocumentType.from_dict(type_)  # noqa: E501
    return 'do some magic!'
