from docx import Document
import sys

try:
    doc = Document(r'D:\private\本科\马成宇\个人简历\AI优化版_AI优化版_简历.docx')

    # 读取所有段落文本
    for para in doc.paragraphs:
        if para.text.strip():
            print(para.text)

    # 读取所有表格
    if doc.tables:
        print("\n--- 表格内容 ---")
        for table in doc.tables:
            for row in table.rows:
                row_data = [cell.text.strip() for cell in row.cells if cell.text.strip()]
                if row_data:
                    print(" | ".join(row_data))
except Exception as e:
    print(f"Error: {e}", file=sys.stderr)
    import traceback
    traceback.print_exc()
