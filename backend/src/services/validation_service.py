 
class ValidationError(Exception):
    pass


def validate_requirement(
    requirement: str
):

    if not requirement:
        raise ValidationError(
            "Requirement cannot be empty."
        )

    if len(requirement.strip()) < 20:
        raise ValidationError(
            "Requirement is too short."
        )

    return True