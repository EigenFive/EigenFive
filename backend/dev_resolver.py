# backend/dev_resolver.py
import os
from connexion.exceptions import ResolverError
from connexion.resolver import Resolver


def _not_implemented(*args, **kwargs):
    return {"error": "Not implemented yet"}, 501


class DevStubResolver(Resolver):
    def __init__(self, allow_stubs: bool = False, **kwargs):
        super().__init__(**kwargs)
        self.allow_stubs = allow_stubs

    def resolve_function_from_operation_id(self, operation_id: str):
        try:
            return super().resolve_function_from_operation_id(operation_id)
        except ResolverError as exc:
            print(f"[dev_resolver] stubbing {operation_id}: {exc}", flush=True)
            if not self.allow_stubs:
                raise
            return _not_implemented