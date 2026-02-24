from django.db import models


class Project(models.Model):
    name = models.CharField()

    def __str__(self):
        return self.name


class Member(models.Model):
    name = models.CharField()
    project = models.ForeignKey(
        Project, on_delete=models.CASCADE, related_name="members"
    )

    def __str__(self):
        return self.name


class Label(models.Model):
    name = models.CharField()
    project = models.ForeignKey(
        Project, on_delete=models.CASCADE, related_name="labels"
    )

    def __str__(self):
        return self.name


class Issue(models.Model):
    title = models.CharField()
    description = models.TextField()
    project = models.ForeignKey(
        Project, on_delete=models.CASCADE, related_name="issues"
    )
    assignees = models.ManyToManyField(Member)
    labels = models.ManyToManyField(Label)

    def __str__(self):
        return self.title
